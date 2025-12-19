using ReactFinalProject.Models;

namespace ReactFinalProject.Contracts.ProjectTasks
{
    public record UpdateTaskStatusRequest(
        Models.TaskStatus Status
    );
}
