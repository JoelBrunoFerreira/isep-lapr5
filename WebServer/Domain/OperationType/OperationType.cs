using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.OperationType;

public class OperationType
{
    [Key]
    [Required]
    public int Id { get; set; }

    [Required]
    [MaxLength(30)] 
    // Name of the Operation Type
    public string Name { get; set; } = string.Empty;
    
    // Ono to Many Relationship
    public List<Staff.Staff>  RequiredStaff{ get; set; } = new List<Staff.Staff>();
    
    [Required]
    [MaxLength(5)]
    public string Duration { get; set; } = DateTime.Now.ToString("HH:mm");
}