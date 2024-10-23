using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Patients
{
    public class PatientDTO
    {
        public string FullName { get; set; } = string.Empty;

        [DataType(DataType.Date)]
        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty; // Gender as string, which we will validate later.

[MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string PhoneNumber { get; set; } = string.Empty;

        [EmailAddress]
        public string Email { get; set; } = string.Empty;

       [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string EmergencyContact { get; set; } = string.Empty;

        public string MedicalRecord { get; set; } = string.Empty; // Optional field
    }
}
