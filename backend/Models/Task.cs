namespace DeliveryApi.Models;

public class TaskItem
{
    public int Id { get; set; }
    public int RouteId { get; set; }
    public string Description { get; set; } = string.Empty;
    public TaskStatus Status { get; set; }
    public DateTime AssignedDate { get; set; }

    public Route Route { get; set; } = null!;
}

public enum TaskStatus
{
    Pending = 0,
    InProgress = 1,
    Completed = 2
}
