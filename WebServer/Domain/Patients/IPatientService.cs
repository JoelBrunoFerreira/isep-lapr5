namespace WebServer.Domain.Patients;

public interface IPatientService
{
        //GET ALL
        Task<List<GetPatientDTO>> GetAllPatientsAsync();

        //GET
        Task<GetPatientDTO> GetPatientByIdAsync(string patientID);

        //POST
        Task AddPatientAsync(PatientDTO postDto);

        //PUT
        Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO putDto);
        // PATCH
        Task<GetPatientDTO?> PatchAsync(string id, PatchPatientDTO patchDTO);
        //DELETE
        Task DeletePatientAsync(string patientID);
        // SEARCH by filters
        Task<List<GetPatientDTO>> SearchPatientsAsync(PatientSearchDTO searchDTO);
        //Verify Patient Profile exists
        Task<GetPatientDTO?> VerifyPatientProfileExistsAsync(string email, string phoneNumber);
        Task LogPatientChangeAsync(Patient patient, string action, string userName);
}
