namespace WebServer.Domain.Patients
{
    public class PatientFactory
    {
        
        private readonly IPatientRepository _patientRepository;

        public PatientFactory(IPatientRepository patientRepository)
        {
            _patientRepository = patientRepository;
        }

        public Patient CreateNewPatient(PatientDTO patientDTO)
        {
            // Generate a new Medical Record Number
            int sequenceNumber = _patientRepository.GetNextSequenceNumber();;
            string medicalRecordNumber = MedicalRecordNumberGenerator.Generate(sequenceNumber);
            
            // Try to parse the Gender string to the enum type
            if (!Enum.TryParse(patientDTO.Gender, true, out Genders genderEnum))
            {
                throw new ArgumentException("Invalid gender value provided.");
            }

            // Create a new patient entity
            return new Patient
            {
                MedicalRecordNumber = medicalRecordNumber,
                FullName = patientDTO.FullName,
                FirstName = NameHelper.GetFirstName(patientDTO.FullName),
                LastName = NameHelper.GetLastName(patientDTO.FullName),
                DateOfBirth = patientDTO.DateOfBirth,
                Gender = genderEnum,
                PhoneNumber = patientDTO.PhoneNumber,
                Email = patientDTO.Email,
                EmergencyContact = patientDTO.EmergencyContact,
                MedicalRecord = patientDTO.MedicalRecord
            };
        }
    }
}
