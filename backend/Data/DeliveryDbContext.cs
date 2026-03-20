using Microsoft.EntityFrameworkCore;
using DeliveryApi.Models;

namespace DeliveryApi.Data;

public class DeliveryDbContext : DbContext
{
    public DeliveryDbContext(DbContextOptions<DeliveryDbContext> options)
        : base(options) { }

    public DbSet<Driver> Drivers => Set<Driver>();
    public DbSet<Vehicle> Vehicles => Set<Vehicle>();
    public DbSet<Models.Route> Routes => Set<Models.Route>();
    public DbSet<TaskItem> Tasks => Set<TaskItem>();
    public DbSet<BankEntry> BankEntries => Set<BankEntry>();
    public DbSet<Customer> Customers => Set<Customer>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<BankEntry>()
            .Property(e => e.Amount)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Models.Route>()
            .Property(r => r.Distance)
            .HasPrecision(18, 2);

        modelBuilder.Entity<Models.Route>()
            .HasOne(r => r.AssignedDriver)
            .WithMany(d => d.Routes)
            .HasForeignKey(r => r.AssignedDriverId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<Models.Route>()
            .HasOne(r => r.AssignedVehicle)
            .WithMany(v => v.Routes)
            .HasForeignKey(r => r.AssignedVehicleId)
            .OnDelete(DeleteBehavior.SetNull);

        modelBuilder.Entity<Vehicle>()
            .Property(v => v.Capacity)
            .HasPrecision(18, 2);

        modelBuilder.Entity<TaskItem>()
            .HasOne(t => t.Route)
            .WithMany(r => r.Tasks)
            .HasForeignKey(t => t.RouteId)
            .OnDelete(DeleteBehavior.Cascade);
    }
}
