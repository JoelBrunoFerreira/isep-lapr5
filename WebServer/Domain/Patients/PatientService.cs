using WebServer.Infrastructure.Patients;

namespace WebServer.Domain.Patients;

public class PatientService : IPatientService
{
    private readonly IPatientRepository _patientRepository;

    public PatientService(IPatientRepository patientRepository)
    {
        _patientRepository = patientRepository;
    }

    public async Task<List<Patient>> GetAllPatientsAsync()
    {
        return await _patientRepository.GetAllPatientsAsync();
    }

    public async Task<Patient> GetPatientByIdAsync(string medicalRecordNumber)
    {
        return await _patientRepository.GetPatientByIdAsync(medicalRecordNumber);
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

    public Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO patientDto)
    {
        throw new NotImplementedException();
    }
}