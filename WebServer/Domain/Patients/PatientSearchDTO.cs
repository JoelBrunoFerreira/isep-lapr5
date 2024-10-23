namespace WebServer.Domain.Patients;

public class PatientSearchDTO
{
    public string? Name { get; set; }
    public string? Email { get; set; }
    public DateTime? DateOfBirth { get; set; }
    public string? MedicalRecordNumber { get; set; }
    //public bool? IsActive { get; set; }
}