using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Users;
using WebServer.Domain.GDPR;

namespace WebServer.Infrastructure;

public class ApplicationDbContext : IdentityDbContext<User>  // <-- Will build User Table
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
    public DbSet<Domain.PatientsLog.PatientLog> PatientsLogs { get; set; }
    public DbSet<Domain.AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; }
    public DbSet<Domain.OperationRequests.OperationRequest> OperationRequests { get; set; }
    public DbSet<Domain.SurgeryRoom.SurgeryRoom> SurgeryRooms { get; set; }
    public DbSet<Domain.OperationTypes.OperationType> OperationTypes { get; set; }
    public DbSet<Domain.Staff.Staff> Staffs { get; set; }
    public DbSet<Domain.Specialization.Specialization> Specializations { get; set; }

    public DbSet<Domain.OperationTypes.RequiredStaff> RequiredStaff { get; set; }
    public DbSet<Domain.OperationTypes.StaffRequirement> StaffRequirements { get; set; }
    public DbSet<Domain.SurgeryTypes.SurgeryType> SurgeryTypes { get; set; }

    public DbSet<LoginAttempt> LoginAttempts { get; set; }

    // Defining Roles
    protected override void OnModelCreating(ModelBuilder builder)
    {
        base.OnModelCreating(builder);

        List<IdentityRole> roles = new List<IdentityRole>
        {
            new IdentityRole
            {
                Name = "Admin",
                NormalizedName = "ADMIN"
            },
            new IdentityRole
            {
                Name = "Doctor",
                NormalizedName = "DOCTOR"
            },
            new IdentityRole
            {
                Name = "Nurse",
                NormalizedName = "NURSE"
            },
            new IdentityRole
            {
                Name = "Technician",
                NormalizedName = "TECHNICIAN"
            },
            new IdentityRole
            {
                Name = "Patient",
                NormalizedName = "PATIENT"
            }
        };
        builder.Entity<IdentityRole>().HasData(roles);

        builder.Entity<LoginAttempt>()
            .HasIndex(l => l.Email);

        builder.Entity<LoginAttempt>()
            .HasIndex(l => l.Timestamp);
    }

    // Notes:
    // ------------------------------------------------------------------------
    // 1) After adding DbSet... you need to run the following:
    // $ dotnet ef migrations add Init
    // $ dotnet ef database update
    //
    //
    // 2) After implement IdentityDbContext<User>... you need to run the following
    // $ dotnet ef migrations add Identity
    // $ dotnet ef database update
    //
    //
    // 3) After implement Identity Roles... you need to run the following
    // $ dotnet ef migrations add SeedRoles
    // $ dotnet ef database update


}
