using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.OperationType;

public class OperationType
{
    [Key]
    public int Id { get; set; }

    [MaxLength(30)] 
    // Name of the Operation Type
    public string Name { get; set; } = string.Empty;
    
    // Ono to Many Relationship
    public List<Staff.Staff>  RequiredStaff{ get; set; } = new List<Staff.Staff>();
    
    public string Duration { get; set; } = string.Empty;
}