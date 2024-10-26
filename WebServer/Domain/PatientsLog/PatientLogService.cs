using WebServer.Domain.Patients;
namespace WebServer.Domain.PatientsLog;

public class PatientLogService : IPatientLogService
{
    private readonly IPatientLogRepository _patientLogRepository;

    public PatientLogService(IPatientLogRepository patientLogRepository)
    {
        _patientLogRepository = patientLogRepository;
    }
    // Patient Profile Logs
    public async Task LogPatientChangeAsync(Patient patient, string action, string userName)
    {
        // Create a log entry for auditing
        var auditLog = new PatientLog
        {
            MedicalRecordNumber = patient.MedicalRecordNumber,
            Action = action,
            ChangedBy = userName,
            Timestamp = DateTime.UtcNow
        };

        await _patientLogRepository.AddLogAsync(auditLog);
    }
}

