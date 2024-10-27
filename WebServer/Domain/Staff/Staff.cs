using System.ComponentModel.DataAnnotations;
using WebServer.Domain.AvailabilitySlot;

namespace WebServer.Domain.Staff;

public class Staff
{
    public int StaffId { get; set; }
    
    [Required]
    [MaxLength(15)]
    [UniqueLicenseNumberId] // Aplica o validador personalizado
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
    [DataType(DataType.EmailAddress)]
    [EmailAddress(ErrorMessage = "Invalid Email Address")]
    [MaxLength(50)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string PhoneNumber { get; set; } = string.Empty;
    
    // ###############################################################################################
    // One-to-Many Relationships
    public List<Specialization.Specialization> Specializations { get; set; } = new List<Specialization.Specialization>();
    public List<AvailabilitySlot.AvailabilitySlot> AvailabilitySlots { get; set; } = new List<AvailabilitySlot.AvailabilitySlot>();
    
    
    
}