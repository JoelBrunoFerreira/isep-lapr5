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
        // POST, create patient profile
        Task AddPatientAsync(Patient patient);
        // PUT, update all fields of patient profile
        Task UpdatePatientAsync(Patient patient);
         // PATCH, update specific fields of patient profile
        Task<Patient?> PatchAsync(string id, PatchPatientDTO patchDTO);
        //DELETE by MedicalRecordNumber
        Task DeletePatientAsync(string patientID);
        
        // GET by email and phone number, verify if exists
        Task<Patient?> GetPatientByEmailAndPhoneNumberAsync(string email, string phoneNumber);
        // GET by filters
        Task<List<Patient>> SearchPatientsAsync(PatientSearchDTO searchDTO);
        // Generate MedicalRecordNumber
        string GenerateMedicalRecordNumber();

        // Get patient ID (Medical Record Number) by name
        Task<string> GetPatientIdByNameAsync(string fullName);
        
    }
}
