using System.ComponentModel.DataAnnotations;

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
        public DateTime DateOfBirth { get; set; }  // Changed to DateTime for proper date handling.

        [Required]
        public Genders Gender { get; set; }

        [Required]
        [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string PhoneNumber { get; set; } = null!; // Changed to string to handle leading zeros.

        [Required]
        [EmailAddress]
        [MaxLength(50)]
        public string Email { get; set; } = string.Empty;

        [Required]
        [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string EmergencyContact { get; set; } = null!; // Changed to string for similar reasons.

        [MaxLength(50)]
        public string MedicalRecord { get; set; } = string.Empty;

        // Constructor to initialize a patient
        public Patient(string fullName, DateTime dateOfBirth, string gender, string email, string phoneNumber, string emergencyContact, string medicalRecord)
        {
            MedicalRecordNumber = MedicalRecordNumberGenerator.Generate(); // External GUID generation
            FirstName = NameHelper.GetFirstName(fullName);
            LastName = NameHelper.GetLastName(fullName);
            FullName = fullName;
            DateOfBirth = dateOfBirth;
            Gender = GenderHelper.GetGender(gender);
            Email = email;
            PhoneNumber = phoneNumber;
            EmergencyContact = emergencyContact;
            MedicalRecord = medicalRecord;
        }

        // Parameterless constructor for EF Core
    public Patient() 
    {
        // Initialize properties if necessary
    }

}