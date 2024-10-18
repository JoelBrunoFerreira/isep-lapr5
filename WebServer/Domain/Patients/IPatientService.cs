using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace WebServer.Domain.Patients;

public interface IPatientService
{
        //GET ALL
        Task<List<GetPatientDTO>> GetAllPatientsAsync();

        //GET
        Task<GetPatientDTO> GetPatientByIdAsync(string medicalRecordNumber);

        //POST
        Task AddPatientAsync(PatientDTO patientDto);
        
        //PUT
        Task UpdatePatientAsync(string medicalRecordNumber, PatientDTO patientDto);
        //DELETE
        Task DeletePatientAsync(string medicalRecordNumber);
}
