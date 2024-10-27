/* using WebServer.Domain.Staff;
using Xunit;

namespace Domain.Tests.Staff
{
    public class StaffTest
    {
        [Fact]
        public void Staff_WithValidData_ShouldCreateStaff()
        {
            // Arrange
            var staffId = 1;
            var name = "Dr. Smith";
            var email = "smith@hospital.com";
            var phoneNumber = "123456789";
            var role = "Surgeon";

            // Act
            var staff = new WebServer.Domain.Staff.Staff
            {
                StaffId = staffId,
                Name = name,
                Email = email,
                PhoneNumber = phoneNumber,
                Role = role
            };

            // Assert
            Assert.Equal(staffId, staff.StaffId);
            Assert.Equal(name, staff.Name);
            Assert.Equal(email, staff.Email);
            Assert.Equal(phoneNumber, staff.PhoneNumber);
            Assert.Equal(role, staff.Role);
        }
    }
}
 */