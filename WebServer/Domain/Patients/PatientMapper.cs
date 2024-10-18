using System;

namespace WebServer.Domain.Patients
{
    public static class PatientMapper
    {
        //POST
        public static Patient MapToPatient(PatientDTO dto)
        {
            return new Patient(
                fullName: dto.FullName,
                dateOfBirth: dto.DateOfBirth,
                gender: dto.Gender,
                email: dto.Email,
                phoneNumber: dto.PhoneNumber,
                emergencyContact: dto.EmergencyContact,
                medicalRecord: dto.MedicalRecord
            );
        }


        // POST
        public static PatientDTO MapToPatientDTO(Patient patient)
        {
            return new PatientDTO
            {
                FullName = patient.FullName,
                DateOfBirth = patient.DateOfBirth,
                Gender = patient.Gender.ToString(),
                Email = patient.Email,
                PhoneNumber = patient.PhoneNumber,
                EmergencyContact = patient.EmergencyContact,
                MedicalRecord = patient.MedicalRecord
            };
        }
        // GET`
        public static GetPatientDTO MapToGetPatientDTO(Patient patient)
        {
            return new GetPatientDTO
            {
                MedicalRecordNumber = patient.MedicalRecordNumber,
                FirstName = patient.FirstName,
                LastName = patient.LastName,
                DateOfBirth = patient.DateOfBirth,
                Gender = patient.Gender.ToString(),
                Email = patient.Email,
                PhoneNumber = patient.PhoneNumber,
                EmergencyContact = patient.EmergencyContact,
                MedicalRecord = patient.MedicalRecord
            };
        }
    }
}
