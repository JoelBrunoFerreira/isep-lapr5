using WebServer.Domain.Shared;

namespace WebServer.Domain.Patients;

public interface IPatientRepository : IRepository<Patient, MedicalRecordNumber>{

}


