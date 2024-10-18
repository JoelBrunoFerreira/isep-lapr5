namespace WebServer.Domain.Patients;
public class PatientDTO
    {
        public string FullName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty; // Gender as string, assuming you will validate and convert it later.

        public string PhoneNumber { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string EmergencyContact { get; set; } = string.Empty;

        public string MedicalRecord { get; set; } = string.Empty; // Optional, so not marked as required.
    }
