namespace WebServer.Domain.Users;

public interface IUsersService
{
    string CreateToken(User user);
    Task<bool> DeleteUserByUserNameAsync(string userName);
}