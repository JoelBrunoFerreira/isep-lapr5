using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Example;

public class Example
{
    public int Id { get; set; }

    [MaxLength(100)]
    public string Name { get; set; } = string.Empty;

    [MaxLength(100)]
    public string Job { get; set; } = string.Empty;
}