using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Patients;

public class Patient
{
        [Key]
        [Required]
        public string MedicalRecordNumber { get; set; }

        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        [Required]
        [MinLength(5)]
        public string FullName { get; set; }

        [Required]
        public DateTime DateOfBirth { get; set; }  // Changed to DateTime for proper date handling.

        [Required]
        public Genders Gender { get; set; }

        [Required]
        [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string PhoneNumber { get; set; }  // Changed to string to handle leading zeros.

        [Required]
        public string Email { get; set; }

        [Required]
        [MaxLength(9, ErrorMessage = "Must have 9 numbers!"), MinLength(9)]
        public string EmergencyContact { get; set; }  // Changed to string for similar reasons.

        public string MedicalRecord { get; set; }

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