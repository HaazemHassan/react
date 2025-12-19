using FluentValidation;

namespace ReactFinalProject.Contracts.ProjectTasks
{
    public class UpdateProjectTaskRequestValidator : AbstractValidator<UpdateProjectTaskRequest>
    {
        public UpdateProjectTaskRequestValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty()
                .MaximumLength(300);

            RuleFor(x => x.Description)
                .MaximumLength(2000);
        }
    }
}
