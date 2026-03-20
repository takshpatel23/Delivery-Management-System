using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DeliveryApi.Data;
using DeliveryApi.DTOs;
using DeliveryApi.Models;

namespace DeliveryApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BankEntriesController : ControllerBase
{
    private readonly DeliveryDbContext _context;

    public BankEntriesController(DeliveryDbContext context) => _context = context;

    private static string TypeName(BankEntryType t) => t == BankEntryType.Income ? "Income" : "Expense";
    private static string PaymentName(PaymentMethod p) => p switch
    {
        PaymentMethod.Cash => "Cash",
        PaymentMethod.Bank => "Bank",
        _ => "Other"
    };

    [HttpGet]
    public async Task<ActionResult<IEnumerable<BankEntryDto>>> GetBankEntries(
        [FromQuery] int? type,
        [FromQuery] DateTime? fromDate,
        [FromQuery] DateTime? toDate)
    {
        var query = _context.BankEntries.AsQueryable();
        if (type.HasValue) query = query.Where(e => (int)e.Type == type.Value);
        if (fromDate.HasValue) query = query.Where(e => e.Date >= fromDate.Value);
        if (toDate.HasValue) query = query.Where(e => e.Date <= toDate.Value);

        var list = await query
            .OrderByDescending(e => e.Date)
            .Select(e => new BankEntryDto
            {
                Id = e.Id,
                Date = e.Date,
                Type = (int)e.Type,
                TypeName = e.Type == BankEntryType.Income ? "Income" : "Expense",
                PaymentMethod = (int)e.PaymentMethod,
                PaymentMethodName = e.PaymentMethod == PaymentMethod.Cash ? "Cash" : e.PaymentMethod == PaymentMethod.Bank ? "Bank" : "Other",
                Amount = e.Amount,
                Description = e.Description
            })
            .ToListAsync();
        return Ok(list);
    }

    [HttpGet("ledger")]
    public async Task<ActionResult<IEnumerable<LedgerGroupDto>>> GetLedger(
        [FromQuery] string groupBy = "month") // "month" or "type"
    {
        var entries = await _context.BankEntries
            .OrderBy(e => e.Date)
            .Select(e => new BankEntryDto
            {
                Id = e.Id,
                Date = e.Date,
                Type = (int)e.Type,
                TypeName = e.Type == BankEntryType.Income ? "Income" : "Expense",
                PaymentMethod = (int)e.PaymentMethod,
                PaymentMethodName = e.PaymentMethod == PaymentMethod.Cash ? "Cash" : e.PaymentMethod == PaymentMethod.Bank ? "Bank" : "Other",
                Amount = e.Amount,
                Description = e.Description
            })
            .ToListAsync();

        List<LedgerGroupDto> groups;
        if (groupBy.Equals("type", StringComparison.OrdinalIgnoreCase))
        {
            groups = entries
                .GroupBy(e => e.TypeName)
                .Select(g => new LedgerGroupDto
                {
                    Key = g.Key,
                    Entries = g.ToList(),
                    TotalIncome = g.Where(x => x.Type == (int)BankEntryType.Income).Sum(x => x.Amount),
                    TotalExpense = g.Where(x => x.Type == (int)BankEntryType.Expense).Sum(x => x.Amount),
                    Balance = g.Where(x => x.Type == (int)BankEntryType.Income).Sum(x => x.Amount) - g.Where(x => x.Type == (int)BankEntryType.Expense).Sum(x => x.Amount)
                })
                .ToList();
        }
        else
        {
            groups = entries
                .GroupBy(e => new { e.Date.Year, e.Date.Month })
                .Select(g => new LedgerGroupDto
                {
                    Key = $"{g.Key.Year}-{g.Key.Month:D2}",
                    Entries = g.ToList(),
                    TotalIncome = g.Where(x => x.Type == (int)BankEntryType.Income).Sum(x => x.Amount),
                    TotalExpense = g.Where(x => x.Type == (int)BankEntryType.Expense).Sum(x => x.Amount),
                    Balance = g.Where(x => x.Type == (int)BankEntryType.Income).Sum(x => x.Amount) - g.Where(x => x.Type == (int)BankEntryType.Expense).Sum(x => x.Amount)
                })
                .OrderByDescending(x => x.Key)
                .ToList();
        }
        return Ok(groups);
    }

    [HttpGet("{id}")]
    public async Task<ActionResult<BankEntryDto>> GetBankEntry(int id)
    {
        var entry = await _context.BankEntries.FindAsync(id);
        if (entry == null) return NotFound();
        return Ok(new BankEntryDto
        {
            Id = entry.Id,
            Date = entry.Date,
            Type = (int)entry.Type,
            TypeName = TypeName(entry.Type),
            PaymentMethod = (int)entry.PaymentMethod,
            PaymentMethodName = PaymentName(entry.PaymentMethod),
            Amount = entry.Amount,
            Description = entry.Description
        });
    }

    [HttpPost]
    public async Task<ActionResult<BankEntryDto>> CreateBankEntry(CreateBankEntryDto dto)
    {
        var entry = new BankEntry
        {
            Date = dto.Date,
            Type = (BankEntryType)dto.Type,
            PaymentMethod = (PaymentMethod)dto.PaymentMethod,
            Amount = dto.Amount,
            Description = dto.Description
        };
        _context.BankEntries.Add(entry);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetBankEntry), new { id = entry.Id }, new BankEntryDto
        {
            Id = entry.Id,
            Date = entry.Date,
            Type = (int)entry.Type,
            TypeName = TypeName(entry.Type),
            PaymentMethod = (int)entry.PaymentMethod,
            PaymentMethodName = PaymentName(entry.PaymentMethod),
            Amount = entry.Amount,
            Description = entry.Description
        });
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateBankEntry(int id, CreateBankEntryDto dto)
    {
        var entry = await _context.BankEntries.FindAsync(id);
        if (entry == null) return NotFound();
        entry.Date = dto.Date;
        entry.Type = (BankEntryType)dto.Type;
        entry.PaymentMethod = (PaymentMethod)dto.PaymentMethod;
        entry.Amount = dto.Amount;
        entry.Description = dto.Description;
        await _context.SaveChangesAsync();
        return NoContent();
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBankEntry(int id)
    {
        var entry = await _context.BankEntries.FindAsync(id);
        if (entry == null) return NotFound();
        _context.BankEntries.Remove(entry);
        await _context.SaveChangesAsync();
        return NoContent();
    }
}
