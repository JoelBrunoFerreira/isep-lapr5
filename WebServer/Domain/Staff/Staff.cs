using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;

public class Staff
{
    [Key]
    [Required]
    public int LicenseNumberId { get; set; }
    
    [MaxLength(15)]
    [Required]
    public string FirstName { get; set; } = string.Empty;
    
    [MaxLength(15)]
    [Required]
    public string LastName { get; set; } = string.Empty;
    
    [MaxLength(100)]
    [Required]
    public string FullName { get; set; } = string.Empty;
    
    [Required]
    public Specialization Specialization { get; set; }
    
    [EmailAddress(ErrorMessage = "Invalid Email Address")]
    public string Email { get; set; } = string.Empty;

    [MaxLength(9), MinLength(9, ErrorMessage = "Phone number must have 9 digits.")]
    public int PhoneNumber { get; set; }
    
    // Ono to Many Relationship
    public List<AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; } =
        new List<AvailabilitySlot.AvailabilitySlot>();

}