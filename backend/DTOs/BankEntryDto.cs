namespace DeliveryApi.DTOs;

public class BankEntryDto
{
    public int Id { get; set; }
    public DateTime Date { get; set; }
    public int Type { get; set; }
    public string TypeName { get; set; } = string.Empty;
    public int PaymentMethod { get; set; }
    public string PaymentMethodName { get; set; } = string.Empty;
    public decimal Amount { get; set; }
    public string Description { get; set; } = string.Empty;
}

public class CreateBankEntryDto
{
    public DateTime Date { get; set; }
    public int Type { get; set; }
    public int PaymentMethod { get; set; }
    public decimal Amount { get; set; }
    public string Description { get; set; } = string.Empty;
}

public class LedgerGroupDto
{
    public string Key { get; set; } = string.Empty; // month or type
    public List<BankEntryDto> Entries { get; set; } = new();
    public decimal TotalIncome { get; set; }
    public decimal TotalExpense { get; set; }
    public decimal Balance { get; set; }
}
