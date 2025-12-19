using FluentValidation;

namespace ReactFinalProject.Contracts.ProjectTasks
{
    public class CreateProjectTaskRequestValidator : AbstractValidator<CreateProjectTaskRequest>
    {
        public CreateProjectTaskRequestValidator()
        {
            RuleFor(x => x.Title)
                .NotEmpty()
                .MaximumLength(300);

            RuleFor(x => x.Description)
                .MaximumLength(2000);

            RuleFor(x => x.ProjectId)
                .GreaterThan(0);
        }
    }
}
