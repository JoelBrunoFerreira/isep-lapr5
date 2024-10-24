using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.Patients
{
    public interface IPatientRepository
    {
        //GET all
        Task<List<Patient>> GetAllPatientsAsync();
        //GET by MedicalRecordNumber
        Task<Patient> GetPatientByIdAsync(string patientID);
        // POST
        Task AddPatientAsync(Patient patient);
        // PUT
        Task UpdatePatientAsync(Patient patient);
         // PATCH
        Task<Patient?> PatchAsync(string id, PatchPatientDTO patchDTO);
        //DELETE by MedicalRecordNumber
        Task DeletePatientAsync(string patientID);
        string GenerateMedicalRecordNumber();
        Task<Patient?> GetPatientByEmailAndPhoneNumberAsync(string email, string phoneNumber);
        Task<List<Patient>> SearchPatientsAsync(PatientSearchDTO searchDTO);
        
        
    }
}
