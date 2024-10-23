using System.Collections.Generic;
using System.Threading.Tasks;
using WebServer.Infrastructure.Patients;

namespace WebServer.Domain.Patients
{
    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _patientRepository;
        private readonly PatientFactory _patientFactory;

        public PatientService(IPatientRepository patientRepository, PatientFactory patientFactory)
        {
            _patientRepository = patientRepository;
            _patientFactory = patientFactory;
        }

        // GET ALL
        public async Task<List<GetPatientDTO>> GetAllPatientsAsync()
        {
            var patients = await _patientRepository.GetAllPatientsAsync();
            return patients.Select(PatientMapper.MapToGetPatientDTO).ToList();
        }

        // GET by MedicalRecordNumber(ID)
        public async Task<GetPatientDTO> GetPatientByIdAsync(string medicalRecordNumber)
        {
            if (string.IsNullOrWhiteSpace(medicalRecordNumber))
            {
                throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
            }

            var patient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber)
                          ?? throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");

            return PatientMapper.MapToGetPatientDTO(patient);
        }

        // POST
        public async Task AddPatientAsync(PatientDTO patientDto)
        {
            if (patientDto == null)
            {
                throw new ArgumentNullException(nameof(patientDto), "Patient data cannot be null.");
            }

            // Use the PatientFactory to create a new patient
            var newPatient = _patientFactory.CreateNewPatient(patientDto);

            await _patientRepository.AddPatientAsync(newPatient);
        }

        // PUT
        public async Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO patientDto)
        {
            if (string.IsNullOrWhiteSpace(medicalRecordNumber))
            {
                throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
            }

            if (patientDto == null)
            {
                throw new ArgumentNullException(nameof(patientDto), "Patient data cannot be null.");
            }

            var existingPatient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber)
                                  ?? throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");

            // Map DTO to the existing Patient entity
            var updatedPatient = PatientMapper.MapToPatient(patientDto);

            // Update properties of the existing patient
            existingPatient.FullName = updatedPatient.FullName;
            existingPatient.FirstName = NameHelper.GetFirstName(updatedPatient.FullName);
            existingPatient.LastName = NameHelper.GetLastName(updatedPatient.FullName);
            existingPatient.DateOfBirth = updatedPatient.DateOfBirth;
            existingPatient.Gender = updatedPatient.Gender;
            existingPatient.Email = updatedPatient.Email;
            existingPatient.PhoneNumber = updatedPatient.PhoneNumber;
            existingPatient.EmergencyContact = updatedPatient.EmergencyContact;
            existingPatient.MedicalRecord = updatedPatient.MedicalRecord;

            await _patientRepository.UpdatePatientAsync(existingPatient);
        }

        // PATCH
        public async Task<GetPatientDTO?> PatchAsync(string id, PatchPatientDTO patchDTO)
        {
            var patchedPatient = await _patientRepository.PatchAsync(id, patchDTO);
            if (patchedPatient == null)
            {
                return null;
            }
            return PatientMapper.MapToGetPatientDTO(patchedPatient);
        }

        // DELETE
        public async Task DeletePatientAsync(string medicalRecordNumber)
        {
            if (string.IsNullOrWhiteSpace(medicalRecordNumber))
            {
                throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
            }

            var existingPatient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber)
                                  ?? throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");

            await _patientRepository.DeletePatientAsync(medicalRecordNumber);
        }

        //GET by filters
        public async Task<List<Patient>> SearchPatientsAsync(PatientSearchDTO searchDTO)
        {
             // Example of additional business logic: ensure at least one search criterion is provided
            if (string.IsNullOrWhiteSpace(searchDTO.Name) &&
                string.IsNullOrWhiteSpace(searchDTO.Email) &&
                !searchDTO.DateOfBirth.HasValue &&
                string.IsNullOrWhiteSpace(searchDTO.MedicalRecordNumber))
            {
                throw new ArgumentException("At least one search criterion must be provided.");
            }

            // Call repository method to search for patients based on the provided criteria
            return await _patientRepository.SearchPatientsAsync(searchDTO);
        }

        //Verify Patient Profile exists
        public async Task<GetPatientDTO?> VerifyPatientProfileExistsAsync(string email, string phoneNumber){
            var existingPatient = await _patientRepository.GetPatientByEmailAndPhoneNumberAsync(email, phoneNumber);
            if (existingPatient == null){
                return null;
            }
           return PatientMapper.MapToGetPatientDTO(existingPatient);
        }
    }
}
