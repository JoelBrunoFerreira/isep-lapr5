namespace WebServer.Domain.Patients;

public static class PatientMapper
{
    // For GET
    // Data that you will return from GET...
    public static AddPatientDTO ToAddPatientDto(this Patient patient)
    {
        return new AddPatientDTO(patient.FirstName, patient.LastName, patient.FullName, patient.DateOfBirth, patient.Gender, patient.PhoneNumber, patient.Email, patient.EmergencyContact);
    }

    // For POST
    // Data that you will be able to submit from POST....
    public static Patient ToPatientFromAddPatientDto(this AddPatientDTO dto)
    {
        return new Patient(dto.FirstName,dto.LastName,dto.FullName,dto.DateOfBirth,dto.Gender,dto.PhoneNumber,dto.Email,dto.EmergencyContact, null, null, dto.Active);
    }
}
