using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
namespace WebServer.Domain.PatientsLog
{
    public class PatientLog
    {
        [Key]
        public int Id { get; set; }
        [ForeignKey("MedicalRecordNumber")]
        public string MedicalRecordNumber { get; set; } = string.Empty;

        public string Action { get; set; } = string.Empty; // Type of action: UPDATE, DELETE, etc.

        public string ChangedBy { get; set; } = string.Empty; // Username or identifier of the person who made the change

        public DateTime Timestamp { get; set; } = DateTime.UtcNow;

        public string OldValue { get; set; } = string.Empty; // Optional: store previous value(s) if necessary

        public string NewValue { get; set; } = string.Empty; // Optional: store new value(s) after the change
    }
}