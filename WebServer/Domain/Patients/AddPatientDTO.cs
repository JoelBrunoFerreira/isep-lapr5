namespace WebServer.Domain.Patients;

public class AddPatientDTO{
    public  string FirstName { get; set ; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string FullName { get; set; } = string.Empty;
    public DateTime DateOfBirth { get; set; }
    public Gender Gender { get; set; }
    public int PhoneNumber { get;set; }
    public string Email { get; set; }
    public int EmergencyContact { get; set; }   
    public bool Active{ get;  set; }

    public AddPatientDTO(string firstName, string lastName, String fullName, DateTime dateOfBirth, Gender gender, int phoneNumber, string email, int emergencyContact){
        FirstName = firstName;
        LastName = lastName;
        DateOfBirth = dateOfBirth;
        Gender = gender;
        PhoneNumber = phoneNumber;
        Email = email;
        EmergencyContact = emergencyContact;
        Active = true;
        FullName = fullName;
    }
}