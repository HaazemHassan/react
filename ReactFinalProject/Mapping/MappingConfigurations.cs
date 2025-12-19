using Mapster;
using ReactFinalProject.Contracts.Authentication;
using ReactFinalProject.Contracts.Projects;
using ReactFinalProject.Models;

namespace ReactFinalProject.Mapping
{
    public class MappingConfigurations : IRegister
    {
        public void Register(TypeAdapterConfig config)
        {
            config.NewConfig<RegisterRequest, ApplicationUser>()
                .Map(dest => dest.UserName, src => src.Email);

            config.NewConfig<Project, ProjectResponse>()
                .Map(dest => dest.TaskCount, src => src.Tasks.Count);
        }
    }
}
