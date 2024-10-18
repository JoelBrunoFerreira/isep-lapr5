using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.Patients
{
    public interface IPatientRepository
    {
        Task<List<Patient>> GetAllPatientsAsync();
        Task<Patient> GetPatientByIdAsync(string medicalRecordNumber);
        Task AddPatientAsync(Patient patient);
        Task UpdatePatientAsync(Patient patient);
        Task DeletePatientAsync(string medicalRecordNumber);
        int GetNextSequenceNumber();
    }
}
