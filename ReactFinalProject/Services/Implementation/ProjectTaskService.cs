using Mapster;
using Microsoft.EntityFrameworkCore;
using ReactFinalProject.Abstractions;
using ReactFinalProject.Contracts.ProjectTasks;
using ReactFinalProject.Errors;
using ReactFinalProject.Models;
using ReactFinalProject.Persistence;
using ReactFinalProject.Services.Abstractions;

namespace ReactFinalProject.Services.Implementation
{
    public class ProjectTaskService : IProjectTaskService
    {
        private readonly AppDbContext _context;

        public ProjectTaskService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<Result<ProjectTaskResponse>> CreateAsync(CreateProjectTaskRequest request, string userId, CancellationToken cancellationToken = default)
        {
            // Verify project exists and belongs to user
            var project = await _context.Projects
                .FirstOrDefaultAsync(p => p.Id == request.ProjectId, cancellationToken);

            if (project is null)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.ProjectNotFound);

            if (project.UserId != userId)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.UnauthorizedAccess);

            var task = new ProjectTask
            {
                Title = request.Title,
                Description = request.Description,
                ProjectId = request.ProjectId,
                Status = Models.TaskStatus.ToDo, // Initial status is always ToDo
                CreatedAt = DateTime.UtcNow
            };

            _context.ProjectTasks.Add(task);
            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success(task.Adapt<ProjectTaskResponse>());
        }

        public async Task<Result<ProjectTaskResponse>> GetByIdAsync(int id, string userId, CancellationToken cancellationToken = default)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .FirstOrDefaultAsync(t => t.Id == id, cancellationToken);

            if (task is null)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.TaskNotFound);

            if (task.Project.UserId != userId)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.UnauthorizedAccess);

            return Result.Success(task.Adapt<ProjectTaskResponse>());
        }

        public async Task<Result<IEnumerable<ProjectTaskResponse>>> GetAllByProjectAsync(int projectId, string userId, CancellationToken cancellationToken = default)
        {
            // Verify project exists and belongs to user
            var project = await _context.Projects
                .FirstOrDefaultAsync(p => p.Id == projectId, cancellationToken);

            if (project is null)
                return Result.Failure<IEnumerable<ProjectTaskResponse>>(ProjectTaskErrors.ProjectNotFound);

            if (project.UserId != userId)
                return Result.Failure<IEnumerable<ProjectTaskResponse>>(ProjectTaskErrors.UnauthorizedAccess);

            var tasks = await _context.ProjectTasks
                .Where(t => t.ProjectId == projectId)
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync(cancellationToken);

            return Result.Success(tasks.Adapt<IEnumerable<ProjectTaskResponse>>());
        }

        public async Task<Result<ProjectTaskResponse>> UpdateAsync(int id, UpdateProjectTaskRequest request, string userId, CancellationToken cancellationToken = default)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .FirstOrDefaultAsync(t => t.Id == id, cancellationToken);

            if (task is null)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.TaskNotFound);

            if (task.Project.UserId != userId)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.UnauthorizedAccess);

            task.Title = request.Title;
            task.Description = request.Description;

            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success(task.Adapt<ProjectTaskResponse>());
        }

        public async Task<Result<ProjectTaskResponse>> UpdateStatusAsync(int id, UpdateTaskStatusRequest request, string userId, CancellationToken cancellationToken = default)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .FirstOrDefaultAsync(t => t.Id == id, cancellationToken);

            if (task is null)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.TaskNotFound);

            if (task.Project.UserId != userId)
                return Result.Failure<ProjectTaskResponse>(ProjectTaskErrors.UnauthorizedAccess);

            task.Status = request.Status;

            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success(task.Adapt<ProjectTaskResponse>());
        }

        public async Task<Result> DeleteAsync(int id, string userId, CancellationToken cancellationToken = default)
        {
            var task = await _context.ProjectTasks
                .Include(t => t.Project)
                .FirstOrDefaultAsync(t => t.Id == id, cancellationToken);

            if (task is null)
                return Result.Failure(ProjectTaskErrors.TaskNotFound);

            if (task.Project.UserId != userId)
                return Result.Failure(ProjectTaskErrors.UnauthorizedAccess);

            _context.ProjectTasks.Remove(task);
            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success();
        }
    }
}
