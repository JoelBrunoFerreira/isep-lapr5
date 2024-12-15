using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;
using WebServer.Infrastructure.Patients;
using WebServer.Domain.PatientsLog;
using WebServer.Infrastructure.PatientsLog;
using WebServer.Domain.Users;
using WebServer.Controllers;

namespace WebServer.Domain.Patients
{
    public class PatientService : IPatientService
    {
        private readonly IPatientRepository _patientRepository;
        private readonly PatientFactory _patientFactory;
        private readonly IPatientLogService _patientLogService;

        public PatientService(IPatientRepository patientRepository, PatientFactory patientFactory, IPatientLogService patientLogService)
        {
            _patientRepository = patientRepository;
            _patientFactory = patientFactory;
            _patientLogService = patientLogService;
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
        public async Task<GetPatientDTO> AddPatientAsync(PatientDTO patientDto)
        {
            if (patientDto == null)
            {
                throw new ArgumentNullException(nameof(patientDto), "Patient data cannot be null.");
            }

            // Use the PatientFactory to create a new patient
            // Generate a new Medical Record Number
            string medicalRecordNumber = _patientRepository.GenerateMedicalRecordNumber();
            var newPatient = _patientFactory.CreateNewPatient(patientDto, medicalRecordNumber);

            await _patientRepository.AddPatientAsync(newPatient);
            await _patientLogService.LogPatientChangeAsync(newPatient, newPatient, "POST", "TODO"); //TODO add user that made the change
            return PatientMapper.MapToGetPatientDTO(newPatient);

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

            // Create a copy of the existing patient for logging
            var oldPatient = CreatePatientCopy(existingPatient);

            // Update properties of the existing patient
            existingPatient.FullName = patientDto.FullName;
            existingPatient.FirstName = NameHelper.GetFirstName(patientDto.FullName);
            existingPatient.LastName = NameHelper.GetLastName(patientDto.FullName);
            existingPatient.DateOfBirth = patientDto.DateOfBirth;
            existingPatient.Gender = GenderHelper.GetGender(patientDto.Gender);
            existingPatient.Email = patientDto.Email;
            existingPatient.PhoneNumber = patientDto.PhoneNumber;
            existingPatient.EmergencyContact = patientDto.EmergencyContact;
            existingPatient.MedicalRecord = patientDto.MedicalRecord;

            await _patientRepository.UpdatePatientAsync(existingPatient);

            // Log the changes
            await _patientLogService.LogPatientChangeAsync(oldPatient, existingPatient, "UPDATE", "TODO");

        }

        //PUT
        public async Task<GetPatientDTO?> PatchAsync(string id, PatchPatientDTO patchDTO)
        {
            if (string.IsNullOrWhiteSpace(id))
            {
                throw new ArgumentException("Patient ID cannot be null or empty.", nameof(id));
            }

            if (patchDTO == null)
            {
                throw new ArgumentNullException(nameof(patchDTO), "Patch data cannot be null.");
            }

            // Retrieve the existing patient before applying patches
            var existingPatient = await _patientRepository.GetPatientByIdAsync(id);
            if (existingPatient == null)
            {
                throw new ArgumentException($"Patient with medical record number '{id}' not found.");
            }
            var oldPatient = CreatePatientCopy(existingPatient);
            // Apply patches to the existing patient
            await _patientRepository.PatchAsync(id, patchDTO);

            // Log the changes
            await _patientLogService.LogPatientChangeAsync(oldPatient, existingPatient, "PATCH", "TODO");

            return PatientMapper.MapToGetPatientDTO(existingPatient);
        }



        // DELETE
        public async Task DeletePatientAsync(string medicalRecordNumber)
        {
            
            if (string.IsNullOrWhiteSpace(medicalRecordNumber))
            {
                throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
            }

            var existingPatient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber)
                                  ?? throw new ArgumentException($"Patient with medical record number '{medicalRecordNumber}' not found.");

            await _patientRepository.DeletePatientAsync(medicalRecordNumber);
            await _patientLogService.LogPatientChangeAsync(existingPatient, existingPatient, "DELETE", "TODO"); //TODO add user that made the change

        }

        //GET by filters
        public async Task<List<GetPatientDTO>> SearchPatientsAsync(PatientSearchDTO searchDTO)
        {
            // Example of additional business logic: ensure at least one search criterion is provided
            if (string.IsNullOrWhiteSpace(searchDTO.Name) &&
                string.IsNullOrWhiteSpace(searchDTO.Email) &&
                !searchDTO.DateOfBirth.HasValue &&
                string.IsNullOrWhiteSpace(searchDTO.MedicalRecordNumber))
            {
                var allPatients = await _patientRepository.GetAllPatientsAsync();
                return allPatients.Select(PatientMapper.MapToGetPatientDTO).ToList();
            }

            // Call repository method to search for patients based on the provided criteria
            var filteredPatients = await _patientRepository.SearchPatientsAsync(searchDTO);
            return filteredPatients.Select(PatientMapper.MapToGetPatientDTO).ToList();
        }

        //Verify Patient Profile exists
        public async Task<GetPatientDTO?> VerifyPatientProfileExistsAsync(string email, string phoneNumber)
        {
            var existingPatient = await _patientRepository.GetPatientByEmailAndPhoneNumberAsync(email, phoneNumber);
            if (existingPatient == null)
            {
                return null;
            }
            return PatientMapper.MapToGetPatientDTO(existingPatient);
        }

        // Get patientID by fullName
        public async Task<string> GetPatientIdByFullName(string fullName)
        {
            return await _patientRepository.GetPatientIdByNameAsync(fullName);
        }

        // Create a copy of the existing patient for logging
        public Patient CreatePatientCopy(Patient existingPatient)
        {
            return new Patient
            {
                MedicalRecordNumber = existingPatient.MedicalRecordNumber,
                FullName = existingPatient.FullName,
                FirstName = existingPatient.FirstName,
                LastName = existingPatient.LastName,
                DateOfBirth = existingPatient.DateOfBirth,
                Gender = existingPatient.Gender,
                Email = existingPatient.Email,
                PhoneNumber = existingPatient.PhoneNumber,
                EmergencyContact = existingPatient.EmergencyContact,
                MedicalRecord = existingPatient.MedicalRecord,
                Appointments = new List<Appointment.Appointment>(existingPatient.Appointments) // If you want to copy appointments too
            };
        }
    }
}
