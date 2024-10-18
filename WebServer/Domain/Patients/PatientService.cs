using WebServer.Infrastructure.Patients;

namespace WebServer.Domain.Patients;

public class PatientService : IPatientService
{
    private readonly IPatientRepository _patientRepository;

    public PatientService(IPatientRepository patientRepository)
    {
        _patientRepository = patientRepository;
    }

    //GET ALL
    public async Task<List<GetPatientDTO>> GetAllPatientsAsync()
    {
        var patients = await _patientRepository.GetAllPatientsAsync();
        return patients.Select(PatientMapper.MapToGetPatientDTO).ToList();
    }

    //GET
    public async Task<GetPatientDTO> GetPatientByIdAsync(string medicalRecordNumber)
    {
        // Validate medicalRecordNumber
        if (string.IsNullOrWhiteSpace(medicalRecordNumber))
        {
            throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
        }

        // Fetch the patient
        var patient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber);

        // Check if the patient was found
        if (patient == null)
        {
            throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");
        }

        // Map the Patient to PatientDTO
        return PatientMapper.MapToGetPatientDTO(patient);
    }

    public async Task AddPatientAsync(PatientDTO patientDto)
    {
        var patient = PatientMapper.MapToPatient(patientDto);
        await _patientRepository.AddPatientAsync(patient);
    }


    public async Task DeletePatientAsync(string medicalRecordNumber)
    {
        var existingPatient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber);
        if (existingPatient == null)
        {
            throw new Exception("Patient not found");
        }

        await _patientRepository.DeletePatientAsync(medicalRecordNumber);
    }

    public async Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO patientDto)
    {
        // Validate input parameters
        if (string.IsNullOrWhiteSpace(medicalRecordNumber))
        {
            throw new ArgumentException("Medical record number cannot be null or empty.", nameof(medicalRecordNumber));
        }

        if (patientDto == null)
        {
            throw new ArgumentNullException(nameof(patientDto), "Patient data cannot be null.");
        }

        // Fetch the existing patient record from the repository
        var existingPatient = await _patientRepository.GetPatientByIdAsync(medicalRecordNumber);

        // Check if the patient exists
        if (existingPatient == null)
        {
            throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");
        }

        // Map DTO to the existing Patient entity
        var updatedPatient = PatientMapper.MapToPatient(patientDto);

        // Update properties of the existing patient as needed
        existingPatient.FullName = updatedPatient.FullName;
        existingPatient.DateOfBirth = updatedPatient.DateOfBirth;
        existingPatient.Gender = updatedPatient.Gender;
        existingPatient.Email = updatedPatient.Email;
        existingPatient.PhoneNumber = updatedPatient.PhoneNumber;
        existingPatient.EmergencyContact = updatedPatient.EmergencyContact;
        existingPatient.MedicalRecord = updatedPatient.MedicalRecord;

        // Save the changes back to the repository
        await _patientRepository.UpdatePatientAsync(existingPatient);
    }
}