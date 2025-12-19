using ReactFinalProject.Abstractions;

namespace ReactFinalProject.Errors
{
    public static class ProjectTaskErrors
    {
        public static readonly Error TaskNotFound = new(
            "ProjectTask.NotFound",
            "Task not found",
            StatusCodes.Status404NotFound);

        public static readonly Error UnauthorizedAccess = new(
            "ProjectTask.UnauthorizedAccess",
            "You don't have permission to access this task",
            StatusCodes.Status403Forbidden);

        public static readonly Error ProjectNotFound = new(
            "ProjectTask.ProjectNotFound",
            "Project not found",
            StatusCodes.Status404NotFound);
    }
}
