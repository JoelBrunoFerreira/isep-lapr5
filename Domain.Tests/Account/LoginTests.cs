using Xunit;
using Moq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using WebServer.Controllers;
using WebServer.Domain.Users;
using WebServer.Domain.Patients;
using Microsoft.Extensions.Logging;
using IdentitySignInResult = Microsoft.AspNetCore.Identity.SignInResult;

/*
public class LoginTests
{
    private readonly Mock<UserManager<User>> _mockUserManager;
    private readonly Mock<IUsersService> _mockUsersService;
    private readonly Mock<SignInManager<User>> _mockSignInManager;
    private readonly Mock<ILogger<AccountController>> _mockLogger;
    private readonly AccountController _accountController;

    public LoginTests()
    {
        _mockUserManager = new Mock<UserManager<User>>(
            Mock.Of<IUserStore<User>>(), null, null, null, null, null, null, null, null);

        _mockUsersService = new Mock<IUsersService>();
        _mockSignInManager = new Mock<SignInManager<User>>(
            _mockUserManager.Object, 
            Mock.Of<Microsoft.AspNetCore.Http.IHttpContextAccessor>(), 
            Mock.Of<IUserClaimsPrincipalFactory<User>>(), 
            null, null, null, null);

        _mockLogger = new Mock<ILogger<AccountController>>();

        _accountController = new AccountController(
            _mockUserManager.Object, 
            _mockUsersService.Object, 
            _mockSignInManager.Object, 
            Mock.Of<IPatientService>());
    }

    [Fact]
    public async Task Login_WithInvalidModel_ReturnsBadRequest()
    {
        // Arrange
        _accountController.ModelState.AddModelError("Email", "Required");

        // Act
        var result = await _accountController.Login(new LoginPatientDto());

        // Assert
        Assert.IsType<BadRequestObjectResult>(result);
    }

}
*/

