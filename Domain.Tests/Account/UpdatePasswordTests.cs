using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Moq;
using Xunit;
using Microsoft.AspNetCore.Http;
using WebServer.Controllers;
using WebServer.Domain.Users;
using WebServer.Domain.Patients;

namespace Domain.Tests.Account;

public class UpdatePasswordTests
{
    private readonly Mock<UserManager<User>> _mockUserManager;
    private readonly Mock<IUsersService> _mockUsersService;
    private readonly Mock<SignInManager<User>> _mockSignInManager;
    private readonly Mock<IPatientService> _mockPatientService;
    private readonly AccountController _controller;

    public UpdatePasswordTests()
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
    public async Task UpdatePassword_InvalidModelState_ReturnsBadRequest()
    {
        // Arrange
        _controller.ModelState.AddModelError("Email", "Required");

        // Act
        var result = await _controller.UpdatePassword(new UpdatePasswordRequestDto());

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

    [Fact]
    public async Task UpdatePassword_UserNotFound_ReturnsNotFound()
    {
        // Arrange
        _mockUserManager.Setup(m => m.FindByEmailAsync(It.IsAny<string>())).ReturnsAsync((User)null);

        var updatePasswordDto = new UpdatePasswordRequestDto { Email = "nonexistent@example.com", NewPassword = "NewPassword123!" };

        // Act
        var result = await _controller.UpdatePassword(updatePasswordDto);

        // Assert
        var notFoundResult = Assert.IsType<NotFoundObjectResult>(result);
        Assert.Equal("User not found.", notFoundResult.Value);
    }

    [Fact]
    public async Task UpdatePassword_RemovePasswordFailed_ReturnsBadRequest()
    {
        // Arrange
        var user = new User { Email = "user@example.com" };
        _mockUserManager.Setup(m => m.FindByEmailAsync(user.Email)).ReturnsAsync(user);
        _mockUserManager.Setup(m => m.RemovePasswordAsync(user)).ReturnsAsync(IdentityResult.Failed(new IdentityError { Description = "Password removal failed" }));

        var updatePasswordDto = new UpdatePasswordRequestDto { Email = user.Email, NewPassword = "NewPassword123!" };

        // Act
        var result = await _controller.UpdatePassword(updatePasswordDto);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
        var errors = Assert.IsType<List<IdentityError>>(badRequestResult.Value);
        Assert.Contains(errors, e => e.Description == "Password removal failed");
    }

    [Fact]
    public async Task UpdatePassword_AddPasswordFailed_ReturnsBadRequest()
    {
        // Arrange
        var user = new User { Email = "user@example.com" };
        _mockUserManager.Setup(m => m.FindByEmailAsync(user.Email)).ReturnsAsync(user);
        _mockUserManager.Setup(m => m.RemovePasswordAsync(user)).ReturnsAsync(IdentityResult.Success);
        _mockUserManager.Setup(m => m.AddPasswordAsync(user, It.IsAny<string>()))
                        .ReturnsAsync(IdentityResult.Failed(new IdentityError { Description = "Password addition failed" }));

        var updatePasswordDto = new UpdatePasswordRequestDto { Email = user.Email, NewPassword = "NewPassword123!" };

        // Act
        var result = await _controller.UpdatePassword(updatePasswordDto);

        // Assert
        var badRequestResult = Assert.IsType<BadRequestObjectResult>(result);
        var errors = Assert.IsType<List<IdentityError>>(badRequestResult.Value);
        Assert.Contains(errors, e => e.Description == "Password addition failed");
    }

    [Fact]
    public async Task UpdatePassword_Success_ReturnsOk()
    {
        // Arrange
        var user = new User { Email = "user@example.com" };
        _mockUserManager.Setup(m => m.FindByEmailAsync(user.Email)).ReturnsAsync(user);
        _mockUserManager.Setup(m => m.RemovePasswordAsync(user)).ReturnsAsync(IdentityResult.Success);
        _mockUserManager.Setup(m => m.AddPasswordAsync(user, It.IsAny<string>())).ReturnsAsync(IdentityResult.Success);

        var updatePasswordDto = new UpdatePasswordRequestDto { Email = user.Email, NewPassword = "NewPassword123!" };

        // Act
        var result = await _controller.UpdatePassword(updatePasswordDto);

        // Assert
        var okResult = Assert.IsType<OkObjectResult>(result);
        Assert.Equal("Password updated successfully.", okResult.Value);
    }
}
