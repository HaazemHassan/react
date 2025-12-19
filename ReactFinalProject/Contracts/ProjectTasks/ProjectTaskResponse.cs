using ReactFinalProject.Models;

namespace ReactFinalProject.Contracts.ProjectTasks
{
    public record ProjectTaskResponse(
        int Id,
        string Title,
        string Description,
        Models.TaskStatus Status,
        DateTime CreatedAt,
        int ProjectId
    );
}
