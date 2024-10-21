using Microsoft.EntityFrameworkCore;

namespace WebServer.Infrastructure;

public class ApplicationDbContext : DbContext
{
    
    // Constructor
    // -------------------------------------
    public ApplicationDbContext(DbContextOptions dbContextOptions) : base(dbContextOptions)
    {
        // Empty constructor to allow instantiation
    }
    
    // Will create DB with the following tables
    // The name of the Table will be the name -> Examples
    public DbSet<Domain.Example.Example> Examples { get; set; }
    public DbSet<Domain.Patients.Patient> Patients { get; set; }
    public DbSet<Domain.AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; }
    public DbSet<Domain.OperationRequests.OperationRequest> OperationRequests { get; set; }
    public DbSet<Domain.SurgeryRoom.SurgeryRoom> SurgeryRooms { get; set; }
    public DbSet<Domain.OperationTypes.OperationType> OperationTypes { get; set; }

    // Note:
    // After adding DbSet... you need to run the following:
    // $ dotnet ef migrations add Init
    // $ dotnet ef database update
}
