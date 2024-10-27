using Newtonsoft.Json;
using WebServer.Domain.Patients;
using WebServer.Domain.PatientsLog;
using System.Collections.Generic;
using System.Threading.Tasks;

public class PatientLogService : IPatientLogService
{
    private readonly IPatientLogRepository _patientLogRepository;

    public PatientLogService(IPatientLogRepository patientLogRepository)
    {
        _patientLogRepository = patientLogRepository;
    }

    // Log changes between old and new patient records
    public async Task LogPatientChangeAsync(Patient oldPatient, Patient newPatient, string action, string userName)
    {

        var changes = ComparePatients(oldPatient, newPatient);

        var auditLog = new PatientLog
        {
            MedicalRecordNumber = newPatient.MedicalRecordNumber,
            Action = action,
            ChangedBy = userName,
            Timestamp = DateTime.UtcNow,
            OldValue = JsonConvert.SerializeObject(changes.OldValues),
            NewValue = JsonConvert.SerializeObject(changes.NewValues)
        };

        await _patientLogRepository.AddLogAsync(auditLog);

    }
    private (Dictionary<string, object> OldValues, Dictionary<string, object> NewValues) ComparePatients(Patient oldPatient, Patient newPatient)
    {
        var oldValues = new Dictionary<string, object>();
        var newValues = new Dictionary<string, object>();

        if (oldPatient.FirstName != newPatient.FirstName)
        {
            oldValues[nameof(oldPatient.FirstName)] = oldPatient.FirstName;
            newValues[nameof(newPatient.FirstName)] = newPatient.FirstName;
        }

        if (oldPatient.LastName != newPatient.LastName)
        {
            oldValues[nameof(oldPatient.LastName)] = oldPatient.LastName;
            newValues[nameof(newPatient.LastName)] = newPatient.LastName;
        }

        if (oldPatient.FullName != newPatient.FullName)
        {
            oldValues[nameof(oldPatient.FullName)] = oldPatient.FullName;
            newValues[nameof(newPatient.FullName)] = newPatient.FullName;
        }

        if (oldPatient.DateOfBirth != newPatient.DateOfBirth)
        {
            oldValues[nameof(oldPatient.DateOfBirth)] = oldPatient.DateOfBirth;
            newValues[nameof(newPatient.DateOfBirth)] = newPatient.DateOfBirth;
        }

        if (oldPatient.Gender != newPatient.Gender)
        {
            oldValues[nameof(oldPatient.Gender)] = oldPatient.Gender;
            newValues[nameof(newPatient.Gender)] = newPatient.Gender;
        }

        if (oldPatient.PhoneNumber != newPatient.PhoneNumber)
        {
            oldValues[nameof(oldPatient.PhoneNumber)] = oldPatient.PhoneNumber;
            newValues[nameof(newPatient.PhoneNumber)] = newPatient.PhoneNumber;
        }

        if (oldPatient.Email != newPatient.Email)
        {
            oldValues[nameof(oldPatient.Email)] = oldPatient.Email;
            newValues[nameof(newPatient.Email)] = newPatient.Email;
        }

        if (oldPatient.EmergencyContact != newPatient.EmergencyContact)
        {
            oldValues[nameof(oldPatient.EmergencyContact)] = oldPatient.EmergencyContact;
            newValues[nameof(newPatient.EmergencyContact)] = newPatient.EmergencyContact;
        }

        if (oldPatient.MedicalRecord != newPatient.MedicalRecord)
        {
            oldValues[nameof(oldPatient.MedicalRecord)] = oldPatient.MedicalRecord;
            newValues[nameof(newPatient.MedicalRecord)] = newPatient.MedicalRecord;
        }

        return (oldValues, newValues);
    }
}
