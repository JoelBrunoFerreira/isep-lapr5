using System.ComponentModel.DataAnnotations;

namespace WebServer.Domain.Users;

public class Users{
    [Key]
    public int ID {get; set;}
}