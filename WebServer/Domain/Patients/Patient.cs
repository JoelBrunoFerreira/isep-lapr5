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
    [DataType(DataType.Date)]
    public DateTime DateOfBirth { get; set; }

    [Required]
    public Genders Gender { get; set; }

    [Required]
    [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
    public string PhoneNumber { get; set; } = string.Empty;

    [Required]
    [EmailAddress(ErrorMessage = "Invalid Email Address")]
    [MaxLength(50)]
    public string Email { get; set; } = string.Empty;

    [Required]
    [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
    public string EmergencyContact { get; set; } = string.Empty;

    [MaxLength(50)]
    public string MedicalRecord { get; set; } = string.Empty;

    //public Boolean ForDeletion { get; set; } = false;
     //public bool? IsActive { get; set; }
    // Ono to Many Relationship
    public List<Appointment.Appointment> Appointments { get; set; } =
        new List<Appointment.Appointment>();
    
}