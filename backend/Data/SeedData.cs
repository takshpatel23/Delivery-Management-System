using DeliveryApi.Models;

namespace DeliveryApi.Data;

public static class SeedData
{
    public static async Task Initialize(DeliveryDbContext context)
    {
        if (!context.Drivers.Any())
        {
            var drivers = new[]
        {
            new Driver { Name = "John Smith", Phone = "555-0101", Email = "john@delivery.com", LicenseNumber = "DL001" },
            new Driver { Name = "Maria Garcia", Phone = "555-0102", Email = "maria@delivery.com", LicenseNumber = "DL002" },
            new Driver { Name = "David Lee", Phone = "555-0103", Email = "david@delivery.com", LicenseNumber = "DL003" },
            new Driver { Name = "Sarah Johnson", Phone = "555-0104", Email = "sarah@delivery.com", LicenseNumber = "DL004" },
            new Driver { Name = "Emma Williams", Phone = "555-0105", Email = "emma@delivery.com", LicenseNumber = "DL005" },
        };
        context.Drivers.AddRange(drivers);
        await context.SaveChangesAsync();

        var vehicles = new[]
        {
            new Vehicle { VehicleNumber = "VAN-001", Type = "Van", Capacity = 500 },
            new Vehicle { VehicleNumber = "TRK-002", Type = "Truck", Capacity = 1200 },
            new Vehicle { VehicleNumber = "VAN-003", Type = "Van", Capacity = 450 },
            new Vehicle { VehicleNumber = "TRK-004", Type = "Truck", Capacity = 1000 },
            new Vehicle { VehicleNumber = "VAN-005", Type = "Van", Capacity = 600 },
        };
        context.Vehicles.AddRange(vehicles);
        await context.SaveChangesAsync();

        var routes = new Models.Route[]
        {
            new Models.Route { StartLocation = "Warehouse A", EndLocation = "Downtown", Distance = 15, EstimatedTime = 30, AssignedDriverId = 1, AssignedVehicleId = 1 },
            new Models.Route { StartLocation = "Warehouse B", EndLocation = "Industrial Park", Distance = 25, EstimatedTime = 45, AssignedDriverId = 2, AssignedVehicleId = 2 },
            new Models.Route { StartLocation = "Warehouse A", EndLocation = "Airport", Distance = 20, EstimatedTime = 40, AssignedDriverId = 3, AssignedVehicleId = 3 },
            new Models.Route { StartLocation = "Warehouse B", EndLocation = "Mall District", Distance = 12, EstimatedTime = 25, AssignedDriverId = 1, AssignedVehicleId = 4 },
            new Models.Route { StartLocation = "Warehouse A", EndLocation = "Port", Distance = 35, EstimatedTime = 60, AssignedDriverId = null, AssignedVehicleId = null },
        };
        context.Routes.AddRange(routes);
        await context.SaveChangesAsync();

        var tasks = new[]
        {
            new TaskItem { RouteId = 1, Description = "Deliver packages to downtown offices", Status = Models.TaskStatus.Completed, AssignedDate = DateTime.UtcNow.AddDays(-2) },
            new TaskItem { RouteId = 1, Description = "Pick up returns", Status = Models.TaskStatus.Pending, AssignedDate = DateTime.UtcNow.AddDays(1) },
            new TaskItem { RouteId = 2, Description = "Industrial delivery - heavy goods", Status = Models.TaskStatus.InProgress, AssignedDate = DateTime.UtcNow.AddDays(-1) },
            new TaskItem { RouteId = 3, Description = "Express airport shipment", Status = Models.TaskStatus.Completed, AssignedDate = DateTime.UtcNow.AddDays(-3) },
            new TaskItem { RouteId = 4, Description = "Mall retail deliveries", Status = Models.TaskStatus.Pending, AssignedDate = DateTime.UtcNow },
            new TaskItem { RouteId = 2, Description = "Follow-up delivery", Status = Models.TaskStatus.Pending, AssignedDate = DateTime.UtcNow.AddDays(2) },
        };
        context.Tasks.AddRange(tasks);
        await context.SaveChangesAsync();

        var bankEntries = new[]
        {
            new BankEntry { Date = DateTime.UtcNow.AddDays(-30), Type = BankEntryType.Income, PaymentMethod = PaymentMethod.Bank, Amount = 5000, Description = "Monthly delivery contracts" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-25), Type = BankEntryType.Expense, PaymentMethod = PaymentMethod.Bank, Amount = 1200, Description = "Fuel" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-20), Type = BankEntryType.Income, PaymentMethod = PaymentMethod.Cash, Amount = 800, Description = "Cash deliveries" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-15), Type = BankEntryType.Expense, PaymentMethod = PaymentMethod.Bank, Amount = 3500, Description = "Vehicle maintenance" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-10), Type = BankEntryType.Income, PaymentMethod = PaymentMethod.Bank, Amount = 4200, Description = "Express fees" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-5), Type = BankEntryType.Expense, PaymentMethod = PaymentMethod.Other, Amount = 450, Description = "Misc supplies" },
            new BankEntry { Date = DateTime.UtcNow.AddDays(-2), Type = BankEntryType.Income, PaymentMethod = PaymentMethod.Bank, Amount = 1500, Description = "Additional contracts" },
            new BankEntry { Date = DateTime.UtcNow, Type = BankEntryType.Expense, PaymentMethod = PaymentMethod.Cash, Amount = 200, Description = "Driver expenses" },
        };
        context.BankEntries.AddRange(bankEntries);
        await context.SaveChangesAsync();
        }

        if (!context.Customers.Any())
        {
            var customers = new[]
            {
                new Customer { Name = "Acme Corp", ContactPerson = "Jane Doe", Phone = "555-1001", Email = "jane@acme.com", Address = "123 Main St, Downtown" },
                new Customer { Name = "Tech Solutions Ltd", ContactPerson = "Bob Wilson", Phone = "555-1002", Email = "bob@techsol.com", Address = "456 Industrial Ave" },
                new Customer { Name = "Green Retail", ContactPerson = "Alice Brown", Phone = "555-1003", Email = "alice@greenretail.com", Address = "789 Mall Drive" },
                new Customer { Name = "Metro Logistics", ContactPerson = "Charlie Davis", Phone = "555-1004", Email = "charlie@metro.com", Address = "321 Port Road" },
                new Customer { Name = "Express Shipping", ContactPerson = "Lena Parker", Phone = "555-1005", Email = "lena@expressship.com", Address = "987 Harbor Blvd" },
            };
            context.Customers.AddRange(customers);
            await context.SaveChangesAsync();
        }
    }
}
