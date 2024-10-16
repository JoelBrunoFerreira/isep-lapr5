using System;

namespace WebServer.Domain.Patients
{
    public class PatientDTO
    {
        public string FullName { get; set; }

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; }  // Gender as string, assuming you will validate and convert it later.

        public string PhoneNumber { get; set; }

        public string Email { get; set; }

        public string EmergencyContact { get; set; }

        public string MedicalRecord { get; set; }  // Optional, so not marked as required.
    }
}
