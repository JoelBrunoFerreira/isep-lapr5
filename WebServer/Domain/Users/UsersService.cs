using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.IdentityModel.Tokens;
using JwtRegisteredClaimNames = Microsoft.IdentityModel.JsonWebTokens.JwtRegisteredClaimNames;

namespace WebServer.Domain.Users;

public class UsersService : IUsersService
{
    private readonly IConfiguration _config;
    private readonly SymmetricSecurityKey _key;
    
    // Constructor
    // ------------------------------------------
    public UsersService(IConfiguration config)
    {
        _config = config;
        _key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_config["JWT:SigninKey"] ?? 
                                                               throw new InvalidOperationException("JWT:SigninKey is empty.")));
    }
    
    // Methods
    // -------------------------------------------
    public string CreateToken(User user)
    {
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Email, user.Email ??
                                                     throw new InvalidOperationException("Email is empty.")),
            new Claim(JwtRegisteredClaimNames.GivenName, user.UserName ??
                                                         throw new InvalidOperationException("Username is empty.")),
            new Claim(JwtRegisteredClaimNames.PhoneNumber, user.PhoneNumber ?? 
                                                           throw new InvalidOperationException("PhoneNumber is empty.")),
        };

        var credentials = new SigningCredentials(_key, SecurityAlgorithms.HmacSha256Signature);

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddDays(7),
            SigningCredentials = credentials,
            Issuer = _config["JWT:Issuer"],
            Audience = _config["JWT:Audience"],
        };

        var tokenHandler = new JwtSecurityTokenHandler();

        var token = tokenHandler.CreateToken(tokenDescriptor);
        
        return tokenHandler.WriteToken(token);
    }
}