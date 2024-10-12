namespace WebServer.Domain.Patients;

public static class PatientMapper
{
    // For GET
    // Data that you will return from GET...
    public static PatientDTO ToPatientDto(this Patient patient)
    {
        return new PatientDTO(patient.Id.AsInt(), patient.FirstName, patient.LastName, patient.DateOfBirth, patient.Gender, patient.PhoneNumber, patient.Email, patient.EmergencyContact, patient.MedicalRecord, patient.AppointmentHistory);
    }

    // For POST
    // Data that you will be able to submit from POST....
    public static Patient ToPatientFromCreateDto(this PatientDTO dto)
    {
        return new Patient(dto.FirstName, dto.LastName, dto.DateOfBirth, dto.Gender, dto.PhoneNumber, dto.Email, dto.EmergencyContact, dto.MedicalRecord, dto.AppointmentHistory);
    }
}
