using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class Users
{
    [Key]
    [Required]
    public int Id { get; set; }
}