using Microsoft.AspNetCore.Identity;

namespace ReactFinalProject.Models
{
    public class ApplicationUser : IdentityUser
    {
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;

        public List<RefreshToken> RefreshTokens { get; set; } = [];
        public List<Project> Projects { get; set; } = [];
    }
}
