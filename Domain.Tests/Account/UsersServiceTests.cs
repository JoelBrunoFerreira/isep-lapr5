using System;
using System.Collections.Generic;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using Moq;
using Xunit;
using WebServer.Controllers;
using WebServer.Domain.Users;
using WebServer.Domain.Patients;
using Microsoft.AspNetCore.Http;

namespace Domain.Tests.Account;

public class UsersServiceTests
{
    private readonly Mock<IConfiguration> _mockConfig;
    private readonly UsersService _usersService;

    public UsersServiceTests()
    {
        // Mock configuration
        _mockConfig = new Mock<IConfiguration>();
        _mockConfig.Setup(config => config["JWT:SigninKey"]).Returns("cyf982p3yb93xhn9f2hmz92fhnxchg94nfxhmzuhxx9o34gcp932fmhxz9pq3ho3uxynpd93yhp3myhxn389yhdms931yxrnp93mz389dhx1793hx7n3xqdlwnhicurf783osdtryof873ns27o8fd783snfy8tnx783f4gns7832f4tgm823ofgti728mfo28dgfno8gsm72ftg7o82gf8m8274gfsmo2847fgmso284f7gs2mo8fgo287gsm2o8s");
        _mockConfig.Setup(config => config["JWT:Issuer"]).Returns("your-issuer");
        _mockConfig.Setup(config => config["JWT:Audience"]).Returns("your-audience");

        _usersService = new UsersService(_mockConfig.Object);
    }

    [Fact]
    public void CreateToken_ValidUser_ReturnsTokenString()
    {
        // Arrange
        var user = new User
        {
            Email = "test@example.com",
            UserName = "TestUser",
            PhoneNumber = "1234567890"
        };

        // Act
        var token = _usersService.CreateToken(user);

        // Assert
        Assert.NotNull(token);
        Assert.IsType<string>(token);
    }

    [Fact]
    public void CreateToken_UserEmailIsNull_ThrowsInvalidOperationException()
    {
        // Arrange
        var user = new User
        {
            Email = null,
            UserName = "TestUser",
            PhoneNumber = "1234567890"
        };

        // Act & Assert
        var exception = Assert.Throws<InvalidOperationException>(() => _usersService.CreateToken(user));
        Assert.Equal("Email is empty.", exception.Message);
    }

    [Fact]
    public void CreateToken_UserNameIsNull_ThrowsInvalidOperationException()
    {
        // Arrange
        var user = new User
        {
            Email = "test@example.com",
            UserName = null,
            PhoneNumber = "1234567890"
        };

        // Act & Assert
        var exception = Assert.Throws<InvalidOperationException>(() => _usersService.CreateToken(user));
        Assert.Equal("Username is empty.", exception.Message);
    }

    [Fact]
    public void CreateToken_PhoneNumberIsNull_ThrowsInvalidOperationException()
    {
        // Arrange
        var user = new User
        {
            Email = "test@example.com",
            UserName = "TestUser",
            PhoneNumber = null
        };

        // Act & Assert
        var exception = Assert.Throws<InvalidOperationException>(() => _usersService.CreateToken(user));
        Assert.Equal("PhoneNumber is empty.", exception.Message);
    }

    [Fact]
    public void Constructor_InvalidSigninKey_ThrowsInvalidOperationException()
    {
        // Arrange
        var mockConfig = new Mock<IConfiguration>();
        mockConfig.Setup(config => config["JWT:SigninKey"]).Returns<string>(null);

        // Act & Assert
        var exception = Assert.Throws<InvalidOperationException>(() => new UsersService(mockConfig.Object));
        Assert.Equal("JWT:SigninKey is empty.", exception.Message);
    }
}
