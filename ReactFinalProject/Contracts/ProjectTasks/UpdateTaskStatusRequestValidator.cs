using FluentValidation;

namespace ReactFinalProject.Contracts.ProjectTasks
{
    public class UpdateTaskStatusRequestValidator : AbstractValidator<UpdateTaskStatusRequest>
    {
        public UpdateTaskStatusRequestValidator()
        {
            RuleFor(x => x.Status)
                .IsInEnum()
                .WithMessage("Status must be one of: ToDo (1), InProgress (2), or Done (3)");
        }
    }
}
