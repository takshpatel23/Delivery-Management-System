namespace DeliveryApi.Models;

public class Route
{
    public int Id { get; set; }
    public string StartLocation { get; set; } = string.Empty;
    public string EndLocation { get; set; } = string.Empty;
    public decimal Distance { get; set; }
    public int EstimatedTime { get; set; } // minutes
    public int? AssignedDriverId { get; set; }
    public int? AssignedVehicleId { get; set; }

    public Driver? AssignedDriver { get; set; }
    public Vehicle? AssignedVehicle { get; set; }
    public ICollection<TaskItem> Tasks { get; set; } = new List<TaskItem>();
}
