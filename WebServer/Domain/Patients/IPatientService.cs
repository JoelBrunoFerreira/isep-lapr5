using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.Patients;

public interface IPatientService
{
   Task<List<Patient>> GetAllPatientsAsync();
        Task<Patient> GetPatientByIdAsync(string medicalRecordNumber);
        Task AddPatientAsync(PatientDTO patientDto);
        Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO patientDto);
        Task DeletePatientAsync(string medicalRecordNumber);
}
