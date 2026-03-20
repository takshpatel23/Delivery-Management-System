namespace DeliveryApi.DTOs;

public class TaskDto
{
    public int Id { get; set; }
    public int RouteId { get; set; }
    public string? RouteSummary { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Status { get; set; }
    public string StatusName { get; set; } = string.Empty;
    public DateTime AssignedDate { get; set; }
}

public class CreateTaskDto
{
    public int RouteId { get; set; }
    public string Description { get; set; } = string.Empty;
    public int Status { get; set; }
}

public class UpdateTaskStatusDto
{
    public int Status { get; set; }
}
