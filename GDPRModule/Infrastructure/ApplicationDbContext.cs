using Microsoft.EntityFrameworkCore;
using GDPRModule.Domain.LoginAudit;

namespace GDPRModule.Infrastructure;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options)
    {
    }

    public DbSet<LoginAttempt> LoginAttempts { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<LoginAttempt>()
            .HasIndex(l => l.Email);

        modelBuilder.Entity<LoginAttempt>()
            .HasIndex(l => l.Timestamp);
    }
}
