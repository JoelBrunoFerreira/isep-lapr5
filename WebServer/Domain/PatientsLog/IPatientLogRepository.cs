using System.Collections.Generic;
using System.Threading.Tasks;
namespace WebServer.Domain.PatientsLog;
public interface IPatientLogRepository
{
    Task AddLogAsync(PatientLog auditLog);
    Task<List<PatientLog>> GetLogsForPatientAsync(string medicalRecordNumber);
}