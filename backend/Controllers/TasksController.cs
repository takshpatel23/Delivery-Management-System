using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DeliveryApi.Data;
using DeliveryApi.DTOs;
using DeliveryApi.Models;

namespace DeliveryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TasksController : ControllerBase
{
    private readonly DeliveryDbContext _context;

    public TasksController(DeliveryDbContext context) => _context = context;

    private static string StatusName(Models.TaskStatus s) => s switch
    {
        Models.TaskStatus.Pending => "Pending",
        Models.TaskStatus.InProgress => "In-Progress",
        Models.TaskStatus.Completed => "Completed",
        _ => "Unknown"
    };

    [HttpGet]
    public async Task<ActionResult<IEnumerable<TaskDto>>> GetTasks()
    {
        var list = await _context.Tasks
            .Include(t => t.Route)
            .Select(t => new TaskDto
            {
                Id = t.Id,
                RouteId = t.RouteId,
                RouteSummary = t.Route.StartLocation + " → " + t.Route.EndLocation,
                Description = t.Description,
                Status = (int)t.Status,
                StatusName = StatusName(t.Status),
                AssignedDate = t.AssignedDate
            })
            .OrderByDescending(t => t.AssignedDate)
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<TaskDto>> GetTask(int id)
    {
        var task = await _context.Tasks.Include(t => t.Route).FirstOrDefaultAsync(t => t.Id == id);
        if (task == null) return NotFound();
        return Ok(new TaskDto
        {
            Id = task.Id,
            RouteId = task.RouteId,
            RouteSummary = task.Route.StartLocation + " → " + task.Route.EndLocation,
            Description = task.Description,
            Status = (int)task.Status,
            StatusName = StatusName(task.Status),
            AssignedDate = task.AssignedDate
        });
    }

    [HttpPost]
    public async Task<ActionResult<TaskDto>> CreateTask(CreateTaskDto dto)
    {
        var route = await _context.Routes.FindAsync(dto.RouteId);
        if (route == null) return BadRequest("Route not found.");
        var task = new TaskItem
        {
            RouteId = dto.RouteId,
            Description = dto.Description,
            Status = (Models.TaskStatus)dto.Status,
            AssignedDate = DateTime.UtcNow
        };
        _context.Tasks.Add(task);
        await _context.SaveChangesAsync();
        var routeSummary = route.StartLocation + " → " + route.EndLocation;
        return CreatedAtAction(nameof(GetTask), new { id = task.Id }, new TaskDto
        {
            Id = task.Id,
            RouteId = task.RouteId,
            RouteSummary = routeSummary,
            Description = task.Description,
            Status = (int)task.Status,
            StatusName = StatusName(task.Status),
            AssignedDate = task.AssignedDate
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateTask(int id, CreateTaskDto dto)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        task.RouteId = dto.RouteId;
        task.Description = dto.Description;
        task.Status = (Models.TaskStatus)dto.Status;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPatch("{id}/status")]
    public async Task<IActionResult> UpdateTaskStatus(int id, UpdateTaskStatusDto dto)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        task.Status = (Models.TaskStatus)dto.Status;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteTask(int id)
    {
        var task = await _context.Tasks.FindAsync(id);
        if (task == null) return NotFound();
        _context.Tasks.Remove(task);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
