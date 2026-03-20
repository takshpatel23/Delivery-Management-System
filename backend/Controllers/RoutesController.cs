using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DeliveryApi.Data;
using DeliveryApi.DTOs;
using DeliveryApi.Models;

namespace DeliveryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RoutesController : ControllerBase
{
    private readonly DeliveryDbContext _context;

    public RoutesController(DeliveryDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<RouteDto>>> GetRoutes()
    {
        var list = await _context.Routes
            .Include(r => r.AssignedDriver)
            .Include(r => r.AssignedVehicle)
            .Select(r => new RouteDto
            {
                Id = r.Id,
                StartLocation = r.StartLocation,
                EndLocation = r.EndLocation,
                Distance = r.Distance,
                EstimatedTime = r.EstimatedTime,
                AssignedDriverId = r.AssignedDriverId,
                AssignedVehicleId = r.AssignedVehicleId,
                AssignedDriverName = r.AssignedDriver != null ? r.AssignedDriver.Name : null,
                AssignedVehicleNumber = r.AssignedVehicle != null ? r.AssignedVehicle.VehicleNumber : null
            })
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<RouteDto>> GetRoute(int id)
    {
        var route = await _context.Routes
            .Include(r => r.AssignedDriver)
            .Include(r => r.AssignedVehicle)
            .FirstOrDefaultAsync(r => r.Id == id);
        if (route == null) return NotFound();
        return Ok(new RouteDto
        {
            Id = route.Id,
            StartLocation = route.StartLocation,
            EndLocation = route.EndLocation,
            Distance = route.Distance,
            EstimatedTime = route.EstimatedTime,
            AssignedDriverId = route.AssignedDriverId,
            AssignedVehicleId = route.AssignedVehicleId,
            AssignedDriverName = route.AssignedDriver?.Name,
            AssignedVehicleNumber = route.AssignedVehicle?.VehicleNumber
        });
    }

    [HttpPost]
    public async Task<ActionResult<RouteDto>> CreateRoute(CreateRouteDto dto)
    {
        var route = new Models.Route
        {
            StartLocation = dto.StartLocation,
            EndLocation = dto.EndLocation,
            Distance = dto.Distance,
            EstimatedTime = dto.EstimatedTime
        };
        _context.Routes.Add(route);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetRoute), new { id = route.Id }, new RouteDto
        {
            Id = route.Id,
            StartLocation = route.StartLocation,
            EndLocation = route.EndLocation,
            Distance = route.Distance,
            EstimatedTime = route.EstimatedTime
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateRoute(int id, CreateRouteDto dto)
    {
        var route = await _context.Routes.FindAsync(id);
        if (route == null) return NotFound();
        route.StartLocation = dto.StartLocation;
        route.EndLocation = dto.EndLocation;
        route.Distance = dto.Distance;
        route.EstimatedTime = dto.EstimatedTime;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpPut("{id}/assign")]
    public async Task<IActionResult> AssignRoute(int id, AssignRouteDto dto)
    {
        var route = await _context.Routes.FindAsync(id);
        if (route == null) return NotFound();
        var driver = await _context.Drivers.FindAsync(dto.DriverId);
        var vehicle = await _context.Vehicles.FindAsync(dto.VehicleId);
        if (driver == null || vehicle == null) return BadRequest("Invalid driver or vehicle.");
        route.AssignedDriverId = dto.DriverId;
        route.AssignedVehicleId = dto.VehicleId;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteRoute(int id)
    {
        var route = await _context.Routes.FindAsync(id);
        if (route == null) return NotFound();
        _context.Routes.Remove(route);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
