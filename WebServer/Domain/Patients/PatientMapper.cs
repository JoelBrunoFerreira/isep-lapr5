namespace WebServer.Domain.Patients
{
    public static class PatientMapper
    {
        // Map PatientDTO to Patient entity (POST)
        public static Patient MapToPatient(PatientDTO dto)
        {
            if (dto == null)
            {
                throw new ArgumentNullException(nameof(dto), "PatientDTO cannot be null.");
            }

            return new Patient
            {
                FullName = dto.FullName,
                DateOfBirth = dto.DateOfBirth,
                Gender = Enum.TryParse<Genders>(dto.Gender, out var gender) 
                    ? gender 
                    : throw new ArgumentException("Invalid gender.", nameof(dto.Gender)),
                Email = dto.Email,
                PhoneNumber = dto.PhoneNumber,
                EmergencyContact = dto.EmergencyContact,
                MedicalRecord = dto.MedicalRecord,
                // Consider if MedicalRecordNumber should be generated here
            };
        }

        // Map Patient entity to PatientDTO (POST)
        public static PatientDTO MapToPatientDTO(Patient patient)
        {
            if (patient == null)
            {
                throw new ArgumentNullException(nameof(patient), "Patient cannot be null.");
            }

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

        // Map Patient entity to GetPatientDTO (GET)
        public static GetPatientDTO MapToGetPatientDTO(Patient patient)
        {
            if (patient == null)
            {
                throw new ArgumentNullException(nameof(patient), "Patient cannot be null.");
            }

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
