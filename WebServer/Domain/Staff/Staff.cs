using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Staff;

public class Staff
{

    [Key]
    [Required]
    public int StaffId { get; set; }
    
    [Required]
    public string LicenseNumberId { get; set; } = string.Empty;
    
    [Required]
    [MaxLength(15)]
    public string FirstName { get; set; } = string.Empty;
    
    [Required] 
    [MaxLength(15)]
    public string LastName { get; set; } = string.Empty;
    
    [Required]
    [MinLength(15)]
    [MaxLength(50)]
    public string FullName { get; set; } = string.Empty;
    
    [Required]
    public Specialization.Specialization Specialization { get; set; } = null!;

    [Required]
    [EmailAddress(ErrorMessage = "Invalid Email Address")]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MaxLength(9), MinLength(9, ErrorMessage = "Phone number must have 9 digits.")]
    public int PhoneNumber { get; set; }
    
    
    // One to Many Relationship
    public List<AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; } =
        new List<AvailabilitySlot.AvailabilitySlot>();

}