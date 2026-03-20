namespace DeliveryApi.DTOs;

public class DashboardStatsDto
{
    public int TotalDrivers { get; set; }
    public int TotalVehicles { get; set; }
    public int ActiveTasks { get; set; }
    public int CompletedTasks { get; set; }
    public decimal TotalIncome { get; set; }
    public decimal TotalExpense { get; set; }
    public decimal NetBalance { get; set; }
    public List<RouteSummaryDto> RecentRoutes { get; set; } = new();
    public List<TaskSummaryDto> RecentTasks { get; set; } = new();
}

public class RouteSummaryDto
{
    public int Id { get; set; }
    public string StartLocation { get; set; } = string.Empty;
    public string EndLocation { get; set; } = string.Empty;
    public string? DriverName { get; set; }
}

public class TaskSummaryDto
{
    public int Id { get; set; }
    public string Description { get; set; } = string.Empty;
    public string Status { get; set; } = string.Empty;
    public DateTime AssignedDate { get; set; }
}
