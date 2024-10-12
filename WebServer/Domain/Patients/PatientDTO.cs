namespace WebServer.Domain.Patients;

public class PatientDTO{
    public int Id { get; set; }
    public  string FirstName { get; private set ; } = string.Empty;
    public string LastName { get; private set; } = string.Empty;
    public string FullName { get; private set; } = string.Empty;
    public DateTime DateOfBirth { get; private set; }
    public string Gender { get; private set; }
    public int PhoneNumber { get;private set; }
    public string Email { get; private set; }
    public int EmergencyContact { get; private set; }
    public string MedicalRecord { get; private set; }
    public string AppointmentHistory { get; private set; }

    public PatientDTO(int id, string firstName, string lastName, DateTime dateOfBirth, string gender, int phoneNumber, string email, int emergencyContact, string medicalRecord, string appointmentHistory){
        this.Id = id;
        this.FirstName = firstName;
        this.LastName = lastName;
        this.DateOfBirth = dateOfBirth;
        this.Gender = gender;
        this.PhoneNumber = phoneNumber;
        this.Email = email;
        this.EmergencyContact = emergencyContact;
        this.MedicalRecord = medicalRecord;
        this.AppointmentHistory = appointmentHistory;
    }
}