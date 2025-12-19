using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ReactFinalProject.Abstractions;
using ReactFinalProject.Contracts.ProjectTasks;
using ReactFinalProject.Services.Abstractions;
using System.Security.Claims;

namespace ReactFinalProject.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ProjectTasksController : ControllerBase
    {
        private readonly IProjectTaskService _taskService;

        public ProjectTasksController(IProjectTaskService taskService)
        {
            _taskService = taskService;
        }

        private string GetCurrentUserId() => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

        [HttpPost]
        public async Task<IActionResult> CreateAsync([FromBody] CreateProjectTaskRequest request, CancellationToken cancellationToken)
        {
            var result = await _taskService.CreateAsync(request, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : result.ToProblem();
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetByIdAsync(int id, CancellationToken cancellationToken)
        {
            var result = await _taskService.GetByIdAsync(id, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : result.ToProblem();
        }

        [HttpGet("project/{projectId}")]
        public async Task<IActionResult> GetAllByProjectAsync(int projectId, CancellationToken cancellationToken)
        {
            var result = await _taskService.GetAllByProjectAsync(projectId, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : result.ToProblem();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateAsync(int id, [FromBody] UpdateProjectTaskRequest request, CancellationToken cancellationToken)
        {
            var result = await _taskService.UpdateAsync(id, request, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : result.ToProblem();
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatusAsync(int id, [FromBody] UpdateTaskStatusRequest request, CancellationToken cancellationToken)
        {
            var result = await _taskService.UpdateStatusAsync(id, request, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? Ok(result.Value) : result.ToProblem();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteAsync(int id, CancellationToken cancellationToken)
        {
            var result = await _taskService.DeleteAsync(id, GetCurrentUserId(), cancellationToken);
            return result.IsSuccess ? NoContent() : result.ToProblem();
        }
    }
}
