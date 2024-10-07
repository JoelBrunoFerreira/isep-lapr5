using Microsoft.EntityFrameworkCore;

namespace WebServer.Infrastructure;

public class ApplicationDbContext : DbContext
{
    // Constructor
    // -------------------------------------
    public ApplicationDbContext(DbContextOptions dbContextOptions) : base(dbContextOptions)
    {
        
    }
    
    // Will create DB with the following Tables
    // ----------------------------------------
    // public DbSet<Entity> Entity { get; set; }   <-- Example
}