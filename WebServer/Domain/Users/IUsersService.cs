namespace WebServer.Domain.Users;

public interface IUsersService
{
    string CreateToken(User user);
}