using System.ComponentModel.DataAnnotations;
using WebServer.Domain.Appointment;

namespace WebServer.Domain.Patients;

public class Patient
{
    [Key]
    [Required]
    [MaxLength(15)]
    public string MedicalRecordNumber { get; set; } = string.Empty;

    [Required]
    public string FirstName { get; set; } = string.Empty;

    [Required]
    public string LastName { get; set; } = string.Empty;

    [Required]
    public string FullName { get; set; } = string.Empty;

    [Required]
    [DataType(DataType.Date)]
    public DateTime DateOfBirth { get; set; }

    [Required]
    public Genders Gender { get; set; }

    [Required]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string PhoneNumber { get; set; } = string.Empty;

    [Required]
    [EmailAddress(ErrorMessage = "Invalid Email Address")]
    [MaxLength(50)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Phone number must be 9 digits.")]
    public string EmergencyContact { get; set; } = string.Empty;

    
    public string MedicalRecord { get; set; } = string.Empty;

    //public Boolean ForDeletion { get; set; } = false;
    //public bool? IsActive { get; set; } = true;
    
    // Ono to Many Relationship
    public List<Appointment.Appointment> Appointments { get; set; } =
        new List<Appointment.Appointment>();
    
}