namespace ReactFinalProject.Models
{
    public class Project
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public string? LogoPath { get; set; }

        // Foreign Key
        public string UserId { get; set; } = string.Empty;
        public ApplicationUser User { get; set; } = null!;

        // Navigation Property
        public List<ProjectTask> Tasks { get; set; } = [];
    }
}
