using WebServer.Domain.Patients;

namespace WebServer.Domain.PatientsLog;


public interface IPatientLogService
{
    // Patient Profile Logs
        Task LogPatientChangeAsync(Patient patient, string action, string userName);
}