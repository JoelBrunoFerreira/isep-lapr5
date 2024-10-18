namespace WebServer.Domain.Patients;
public class PatientDTO
    {
        public string FullName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty; // Gender as string, assuming you will validate and convert it later.

        public int PhoneNumber { get; set; }

        public string Email { get; set; } = string.Empty;

        public int EmergencyContact { get; set; }

        public string MedicalRecord { get; set; } = string.Empty; // Optional, so not marked as required.
    }
