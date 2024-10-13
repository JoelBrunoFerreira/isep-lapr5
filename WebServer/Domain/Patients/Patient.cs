using System.ComponentModel.DataAnnotations;
using WebServer.Domain.Shared;

namespace WebServer.Domain.Patients;
public class Patient : Entity<MedicalRecordNumber>, IAggregateRoot
{
    
    public  string FirstName { get; private set ; } = string.Empty;
    public string LastName { get; private set; } = string.Empty;
    public string FullName { get; private set; } = string.Empty;
    public DateTime DateOfBirth { get; private set; }
    public Gender Gender { get; private set; }
    public int PhoneNumber { get;private set; }
    public string Email { get; private set; }
    public int EmergencyContact { get; private set; }
    public string MedicalRecord { get; private set; }
    public string AppointmentHistory { get; private set; }
    public bool Verified { get; private set; }
    public bool Active{ get;  private set; }

    public Patient(string firstName, string lastName, String fullName, DateTime dateOfBirth, Gender gender, int phoneNumber, string email, int emergencyContact, string medicalRecord, string appointmentHistory, bool active){
        FirstName = firstName;
        LastName = lastName;
        FullName = fullName;
        DateOfBirth = dateOfBirth;
        Gender = gender;
        PhoneNumber = phoneNumber;
        Email = email;
        EmergencyContact = emergencyContact;
        MedicalRecord = medicalRecord;
        AppointmentHistory = appointmentHistory;
        Active = active;
    }

}