using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DeliveryApi.Data;
using DeliveryApi.DTOs;
using DeliveryApi.Models;

namespace DeliveryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DriversController : ControllerBase
{
    private readonly DeliveryDbContext _context;

    public DriversController(DeliveryDbContext context) => _context = context;

    [HttpGet]
    public async Task<ActionResult<IEnumerable<DriverDto>>> GetDrivers()
    {
        var list = await _context.Drivers
            .Select(d => new DriverDto
            {
                Id = d.Id,
                Name = d.Name,
                Phone = d.Phone,
                Email = d.Email,
                LicenseNumber = d.LicenseNumber
            })
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<DriverDto>> GetDriver(int id)
    {
        var driver = await _context.Drivers.FindAsync(id);
        if (driver == null) return NotFound();
        return Ok(new DriverDto
        {
            Id = driver.Id,
            Name = driver.Name,
            Phone = driver.Phone,
            Email = driver.Email,
            LicenseNumber = driver.LicenseNumber
        });
    }

    [HttpPost]
    public async Task<ActionResult<DriverDto>> CreateDriver(CreateDriverDto dto)
    {
        var driver = new Driver
        {
            Name = dto.Name,
            Phone = dto.Phone,
            Email = dto.Email,
            LicenseNumber = dto.LicenseNumber
        };
        _context.Drivers.Add(driver);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetDriver), new { id = driver.Id }, new DriverDto
        {
            Id = driver.Id,
            Name = driver.Name,
            Phone = driver.Phone,
            Email = driver.Email,
            LicenseNumber = driver.LicenseNumber
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateDriver(int id, CreateDriverDto dto)
    {
        var driver = await _context.Drivers.FindAsync(id);
        if (driver == null) return NotFound();
        driver.Name = dto.Name;
        driver.Phone = dto.Phone;
        driver.Email = dto.Email;
        driver.LicenseNumber = dto.LicenseNumber;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteDriver(int id)
    {
        var driver = await _context.Drivers.FindAsync(id);
        if (driver == null) return NotFound();
        _context.Drivers.Remove(driver);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
