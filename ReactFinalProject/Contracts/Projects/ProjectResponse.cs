namespace ReactFinalProject.Contracts.Projects
{
    public record ProjectResponse(
        int Id,
        string Name,
        string Description,
        DateTime CreatedAt,
        string? LogoPath,
        string UserId,
        int TaskCount
    );
}
