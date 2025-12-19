namespace ReactFinalProject.Contracts.ProjectTasks
{
    public record CreateProjectTaskRequest(
        string Title,
        string Description,
        int ProjectId
    );
}
