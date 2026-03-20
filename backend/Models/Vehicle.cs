namespace DeliveryApi.Models;

public class Vehicle
{
    public int Id { get; set; }
    public string VehicleNumber { get; set; } = string.Empty;
    public string Type { get; set; } = string.Empty;
    public decimal Capacity { get; set; }

    public ICollection<Route> Routes { get; set; } = new List<Route>();
}
