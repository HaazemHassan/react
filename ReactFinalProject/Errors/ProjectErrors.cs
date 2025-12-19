using ReactFinalProject.Abstractions;

namespace ReactFinalProject.Errors
{
    public static class ProjectErrors
    {
        public static readonly Error ProjectNotFound = new(
            "Project.NotFound",
            "Project not found",
            StatusCodes.Status404NotFound);

        public static readonly Error UnauthorizedAccess = new(
            "Project.UnauthorizedAccess",
            "You don't have permission to access this project",
            StatusCodes.Status403Forbidden);

        public static readonly Error InvalidImage = new(
            "Project.InvalidImage",
            "Invalid image file",
            StatusCodes.Status400BadRequest);
    }
}
