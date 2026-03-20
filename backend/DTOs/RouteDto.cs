namespace DeliveryApi.DTOs;

public class RouteDto
{
    public int Id { get; set; }
    public string StartLocation { get; set; } = string.Empty;
    public string EndLocation { get; set; } = string.Empty;
    public decimal Distance { get; set; }
    public int EstimatedTime { get; set; }
    public int? AssignedDriverId { get; set; }
    public int? AssignedVehicleId { get; set; }
    public string? AssignedDriverName { get; set; }
    public string? AssignedVehicleNumber { get; set; }
}

public class CreateRouteDto
{
    public string StartLocation { get; set; } = string.Empty;
    public string EndLocation { get; set; } = string.Empty;
    public decimal Distance { get; set; }
    public int EstimatedTime { get; set; }
}

public class AssignRouteDto
{
    public int DriverId { get; set; }
    public int VehicleId { get; set; }
}
