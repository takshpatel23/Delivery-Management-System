namespace DeliveryApi.Models;

public class BankEntry
{
    public int Id { get; set; }
    public DateTime Date { get; set; }
    public BankEntryType Type { get; set; }
    public PaymentMethod PaymentMethod { get; set; }
    public decimal Amount { get; set; }
    public string Description { get; set; } = string.Empty;
}

public enum BankEntryType
{
    Income = 0,
    Expense = 1
}

public enum PaymentMethod
{
    Cash = 0,
    Bank = 1,
    Other = 2
}
