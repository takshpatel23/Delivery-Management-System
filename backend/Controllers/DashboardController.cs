using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DeliveryApi.Data;
using DeliveryApi.DTOs;
using DeliveryApi.Models;

namespace DeliveryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly DeliveryDbContext _context;

    public DashboardController(DeliveryDbContext context) => _context = context;

    [HttpGet("stats")]
    public async Task<ActionResult<DashboardStatsDto>> GetStats()
    {
        var totalDrivers = await _context.Drivers.CountAsync();
        var totalVehicles = await _context.Vehicles.CountAsync();
        var activeTasks = await _context.Tasks.CountAsync(t => t.Status == Models.TaskStatus.Pending || t.Status == Models.TaskStatus.InProgress);
        var completedTasks = await _context.Tasks.CountAsync(t => t.Status == Models.TaskStatus.Completed);

        var income = await _context.BankEntries.Where(e => e.Type == BankEntryType.Income).SumAsync(e => e.Amount);
        var expense = await _context.BankEntries.Where(e => e.Type == BankEntryType.Expense).SumAsync(e => e.Amount);

        var recentRoutes = await _context.Routes
            .Include(r => r.AssignedDriver)
            .OrderByDescending(r => r.Id)
            .Take(5)
            .Select(r => new RouteSummaryDto
            {
                Id = r.Id,
                StartLocation = r.StartLocation,
                EndLocation = r.EndLocation,
                DriverName = r.AssignedDriver != null ? r.AssignedDriver.Name : null
            })
            .ToListAsync();

        var recentTasks = await _context.Tasks
            .OrderByDescending(t => t.AssignedDate)
            .Take(5)
            .Select(t => new TaskSummaryDto
            {
                Id = t.Id,
                Description = t.Description,
                Status = t.Status == Models.TaskStatus.Pending ? "Pending" : t.Status == Models.TaskStatus.InProgress ? "In-Progress" : "Completed",
                AssignedDate = t.AssignedDate
            })
            .ToListAsync();

        return Ok(new DashboardStatsDto
        {
            TotalDrivers = totalDrivers,
            TotalVehicles = totalVehicles,
            ActiveTasks = activeTasks,
            CompletedTasks = completedTasks,
            TotalIncome = income,
            TotalExpense = expense,
            NetBalance = income - expense,
            RecentRoutes = recentRoutes,
            RecentTasks = recentTasks
        });
    }
}
