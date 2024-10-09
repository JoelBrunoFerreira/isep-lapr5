namespace WebServer.Domain.Example;

public class UpdateExampleRequestDto  // <-- To PUT Requests
{
    public int Id { get; set; }
    
    public string Name { get; set; } = string.Empty;
    
    public string Job { get; set; } = string.Empty;
}