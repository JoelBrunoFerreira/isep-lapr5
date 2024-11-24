using WebServer.Domain.Patients;

namespace WebServer.Domain.PatientsLog;


public interface IPatientLogService
{
    // Patient Profile Logs
        Task LogPatientChangeAsync(Patient oldPatient, Patient newPatient, string action, string userName);
}