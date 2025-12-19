using ReactFinalProject.Abstractions;
using ReactFinalProject.Contracts.Projects;

namespace ReactFinalProject.Services.Abstractions
{
    public interface IProjectService
    {
        Task<Result<ProjectResponse>> CreateAsync(CreateProjectRequest request, string userId, CancellationToken cancellationToken = default);
        Task<Result<ProjectResponse>> GetByIdAsync(int id, string userId, CancellationToken cancellationToken = default);
        Task<Result<IEnumerable<ProjectResponse>>> GetAllByUserAsync(string userId, CancellationToken cancellationToken = default);
        Task<Result<ProjectResponse>> UpdateAsync(int id, UpdateProjectRequest request, string userId, CancellationToken cancellationToken = default);
        Task<Result> DeleteAsync(int id, string userId, CancellationToken cancellationToken = default);
    }
}
