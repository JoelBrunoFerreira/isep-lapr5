using System;

namespace WebServer.Domain.Patients
{
    public class GetPatientDTO
    {
        public string MedicalRecordNumber { get; set; } = string.Empty;
        public string FirstName { get; set; } = string.Empty;
        public string LastName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty;

        public string PhoneNumber { get; set; } = string.Empty;

        public string Email { get; set; } = string.Empty;

        public string EmergencyContact { get; set; } = string.Empty;

        public string MedicalRecord { get; set; }  = string.Empty;
    }
}
