namespace WebServer.Domain.Specialization;

public class SpecializationDto
{
    public int Id { get; set; }
    
    public string SpecializationTypes { get; set; } = string.Empty;
    
    public int? StaffId { get; set; }
}