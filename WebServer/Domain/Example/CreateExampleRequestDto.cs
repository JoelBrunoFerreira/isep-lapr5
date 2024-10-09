namespace WebServer.Domain.Example;

public class CreateExampleRequestDto  // <-- To POST Requests
{
    
    public string Name { get; set; } = string.Empty;
    
    public string Job { get; set; } = string.Empty;
}