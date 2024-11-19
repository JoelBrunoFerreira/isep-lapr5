using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Moq;
using Xunit;
using System.Linq;
using Microsoft.AspNetCore.Http;
using WebServer.Controllers;
using WebServer.Domain.Users;
using WebServer.Domain.Patients;


namespace Domain.Tests.Account;
/*
public class RegisterBackofficeUserTests
{
    private readonly Mock<UserManager<User>> _mockUserManager;
    private readonly Mock<IUsersService> _mockUsersService;
    private readonly Mock<SignInManager<User>> _mockSignInManager;
    private readonly Mock<IPatientService> _mockPatientService;
    private readonly AccountController _controller;

    public RegisterBackofficeUserTests()
    {
        _mockUserManager = new Mock<UserManager<User>>(
            Mock.Of<IUserStore<User>>(), null, null, null, null, null, null, null, null);

        _mockUsersService = new Mock<IUsersService>();
        _mockSignInManager = new Mock<SignInManager<User>>(
            _mockUserManager.Object, Mock.Of<IHttpContextAccessor>(), Mock.Of<IUserClaimsPrincipalFactory<User>>(), null, null, null, null);
        _mockPatientService = new Mock<IPatientService>();

        _controller = new AccountController(_mockUserManager.Object, _mockUsersService.Object, _mockSignInManager.Object, _mockPatientService.Object);
    }
    
    [Fact]
    public async Task RegisterBackOfficeUser_InvalidModelState_ReturnsBadRequest()
    {
        // Arrange
        _controller.ModelState.AddModelError("Email", "Required");

        // Act
        var result = await _controller.RegisterBackOfficeUser(new RegisterBackOfficeDto());

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task RegisterBackOfficeUser_UserCreationFailed_ReturnsBadRequest()
    {
        // Arrange
        var registerDto = new RegisterBackOfficeDto { Email = "test@example.com", Password = "Password123!", Role = "Admin" };
        _mockUserManager.Setup(m => m.CreateAsync(It.IsAny<User>(), registerDto.Password))
                        .ReturnsAsync(IdentityResult.Failed(new IdentityError { Description = "User creation failed" }));

        // Act
        var result = await _controller.RegisterBackOfficeUser(registerDto);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
        var errors = Assert.IsType<List<IdentityError>>(badRequestResult.Value);
        Assert.Contains(errors, e => e.Description == "User creation failed");
    }

    [Fact]
    public async Task RegisterBackOfficeUser_RoleAssignmentFailed_ReturnsBadRequest()
    {
        // Arrange
        var user = new User { Email = "test@example.com", UserName = "test@example.com", IsActive = true };
        var registerDto = new RegisterBackOfficeDto { Email = "test@example.com", Password = "Password123!", Role = "Admin" };

        _mockUserManager.Setup(m => m.CreateAsync(It.IsAny<User>(), registerDto.Password))
                        .ReturnsAsync(IdentityResult.Success);
        _mockUserManager.Setup(m => m.AddToRoleAsync(It.IsAny<User>(), registerDto.Role))
                        .ReturnsAsync(IdentityResult.Failed(new IdentityError { Description = "Role assignment failed" }));

        // Act
        var result = await _controller.RegisterBackOfficeUser(registerDto);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
        var errors = Assert.IsType<List<IdentityError>>(badRequestResult.Value);
        Assert.Contains(errors, e => e.Description == "Role assignment failed");
    }
    
}
*/
