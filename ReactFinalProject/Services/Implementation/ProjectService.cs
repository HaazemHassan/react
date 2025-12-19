using Mapster;
using Microsoft.EntityFrameworkCore;
using ReactFinalProject.Abstractions;
using ReactFinalProject.Contracts.Projects;
using ReactFinalProject.Errors;
using ReactFinalProject.Models;
using ReactFinalProject.Persistence;
using ReactFinalProject.Services.Abstractions;

namespace ReactFinalProject.Services.Implementation
{
    public class ProjectService : IProjectService
    {
        private readonly AppDbContext _context;
        private readonly IImageService _imageService;

        public ProjectService(AppDbContext context, IImageService imageService)
        {
            _context = context;
            _imageService = imageService;
        }

        public async Task<Result<ProjectResponse>> CreateAsync(CreateProjectRequest request, string userId, CancellationToken cancellationToken = default)
        {
            var project = new Project
            {
                Name = request.Name,
                Description = request.Description,
                UserId = userId,
                CreatedAt = DateTime.UtcNow
            };

            // Handle logo upload if provided
            if (request.Logo != null)
            {
                try
                {
                    var logoPath = await _imageService.UploadImageAsync(request.Logo, "projects");
                    project.LogoPath = logoPath;
                }
                catch (Exception ex)
                {
                    return Result.Failure<ProjectResponse>(new Error("Project.UploadFailed", ex.Message, StatusCodes.Status400BadRequest));
                }
            }

            _context.Projects.Add(project);
            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success(project.Adapt<ProjectResponse>());
        }

        public async Task<Result<ProjectResponse>> GetByIdAsync(int id, string userId, CancellationToken cancellationToken = default)
        {
            var project = await _context.Projects
                .Include(p => p.Tasks)
                .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);

            if (project is null)
                return Result.Failure<ProjectResponse>(ProjectErrors.ProjectNotFound);

            if (project.UserId != userId)
                return Result.Failure<ProjectResponse>(ProjectErrors.UnauthorizedAccess);

            return Result.Success(project.Adapt<ProjectResponse>());
        }

        public async Task<Result<IEnumerable<ProjectResponse>>> GetAllByUserAsync(string userId, CancellationToken cancellationToken = default)
        {
            var projects = await _context.Projects
                .Include(p => p.Tasks)
                .Where(p => p.UserId == userId)
                .OrderByDescending(p => p.CreatedAt)
                .ToListAsync(cancellationToken);

            return Result.Success(projects.Adapt<IEnumerable<ProjectResponse>>());
        }

        public async Task<Result<ProjectResponse>> UpdateAsync(int id, UpdateProjectRequest request, string userId, CancellationToken cancellationToken = default)
        {
            var project = await _context.Projects
                .Include(p => p.Tasks)
                .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);

            if (project is null)
                return Result.Failure<ProjectResponse>(ProjectErrors.ProjectNotFound);

            if (project.UserId != userId)
                return Result.Failure<ProjectResponse>(ProjectErrors.UnauthorizedAccess);

            project.Name = request.Name;
            project.Description = request.Description;

            // Handle logo upload if provided
            if (request.Logo != null)
            {
                try
                {
                    // Delete old logo if exists
                    if (!string.IsNullOrEmpty(project.LogoPath))
                    {
                        await _imageService.DeleteImageAsync(project.LogoPath);
                    }

                    // Upload new logo
                    var logoPath = await _imageService.UploadImageAsync(request.Logo, "projects");
                    project.LogoPath = logoPath;
                }
                catch (Exception ex)
                {
                    return Result.Failure<ProjectResponse>(new Error("Project.UploadFailed", ex.Message, StatusCodes.Status400BadRequest));
                }
            }

            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success(project.Adapt<ProjectResponse>());
        }

        public async Task<Result> DeleteAsync(int id, string userId, CancellationToken cancellationToken = default)
        {
            var project = await _context.Projects
                .Include(p => p.Tasks)
                .FirstOrDefaultAsync(p => p.Id == id, cancellationToken);

            if (project is null)
                return Result.Failure(ProjectErrors.ProjectNotFound);

            if (project.UserId != userId)
                return Result.Failure(ProjectErrors.UnauthorizedAccess);

            // Delete all tasks associated with this project
            if (project.Tasks.Count > 0)
            {
                _context.ProjectTasks.RemoveRange(project.Tasks);
            }

            // Delete logo if exists
            if (!string.IsNullOrEmpty(project.LogoPath))
            {
                await _imageService.DeleteImageAsync(project.LogoPath);
            }

            _context.Projects.Remove(project);
            await _context.SaveChangesAsync(cancellationToken);

            return Result.Success();
        }
    }
}
