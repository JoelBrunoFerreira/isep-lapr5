using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;

public class Staff
{
    [Key]
    public int LicenseNumberId { get; set; }
    
    [MaxLength(15)]
    public string FirstName { get; set; } = string.Empty;
    
    [MaxLength(15)]
    public string LastName { get; set; } = string.Empty;
    
    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;
    
    [Required]
    public Specialization Specialization { get; set; }
    
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [MaxLength(9)]
    public int PhoneNumber { get; set; }
    
    // Ono to Many Relationship
    public List<DateTime> AvailabilitySlots  { get; set; } = new List<DateTime>();
    
}