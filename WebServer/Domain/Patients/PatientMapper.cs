using System;

namespace WebServer.Domain.Patients
{
    public static class PatientMapper
    {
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

        // Optionally, if you need to map from `Patient` back to `PatientDTO`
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
    }
}
