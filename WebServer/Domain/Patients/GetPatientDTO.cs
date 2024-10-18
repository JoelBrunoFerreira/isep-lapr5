using System;

namespace WebServer.Domain.Patients
{
    public class GetPatientDTO
    {
        public string MedicalRecordNumber { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; }  // Gender as string, assuming you will validate and convert it later.

        public int PhoneNumber { get; set; }

        public string Email { get; set; }

        public int EmergencyContact { get; set; }

        public string MedicalRecord { get; set; }  // Optional, so not marked as required.
    }
}
