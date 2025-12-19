namespace ReactFinalProject.Contracts.Projects
{
    public record UpdateProjectRequest(
        string Name,
        string Description,
        IFormFile? Logo
    );
}
