namespace ReactFinalProject.Contracts.Projects
{
    public record CreateProjectRequest(
        string Name,
        string Description,
        IFormFile? Logo
    );
}
