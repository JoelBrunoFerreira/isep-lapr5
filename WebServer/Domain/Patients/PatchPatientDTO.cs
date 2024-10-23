using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Patients;

public class PatchPatientDTO
{
    public string? FullName { get; set; }
    [DataType(DataType.Date)]
    public DateTime? DateOfBirth { get; set; }
    [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Emergency contact must be exactly 9 digits.")]
    public string? PhoneNumber { get; set; }
    [EmailAddress]
    public string? Email { get; set; }
    public string? Gender { get; set; }

    [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
    [RegularExpression(@"^\d{9}$", ErrorMessage = "Emergency contact must be exactly 9 digits.")]
    public string? EmergencyContact { get; set; }
    public string? MedicalRecord { get; set; }

}
