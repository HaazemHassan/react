using ReactFinalProject.Abstractions;
using ReactFinalProject.Contracts.ProjectTasks;

namespace ReactFinalProject.Services.Abstractions
{
    public interface IProjectTaskService
    {
        Task<Result<ProjectTaskResponse>> CreateAsync(CreateProjectTaskRequest request, string userId, CancellationToken cancellationToken = default);
        Task<Result<ProjectTaskResponse>> GetByIdAsync(int id, string userId, CancellationToken cancellationToken = default);
        Task<Result<IEnumerable<ProjectTaskResponse>>> GetAllByProjectAsync(int projectId, string userId, CancellationToken cancellationToken = default);
        Task<Result<ProjectTaskResponse>> UpdateAsync(int id, UpdateProjectTaskRequest request, string userId, CancellationToken cancellationToken = default);
        Task<Result<ProjectTaskResponse>> UpdateStatusAsync(int id, UpdateTaskStatusRequest request, string userId, CancellationToken cancellationToken = default);
        Task<Result> DeleteAsync(int id, string userId, CancellationToken cancellationToken = default);
    }
}
