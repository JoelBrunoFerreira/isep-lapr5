/* using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using Xunit;
using WebServer.Domain.Staff;

namespace Domain.Tests.Staff
{
    public class StaffTests
    {
        private Staff staff;  // Use the actual class name from your domain model

        [Fact]
        public void CreateStaff_ValidData_ReturnsStaff()
        {
            var staff = new Staff();  // Use your actual Staff class
        }

        private Staff CreateValidStaff()
        {
            return new Staff
            {
                StaffId = 1,
                LicenseNumberId = "LICENSE123",
                FirstName = "John",
                LastName = "Doe",
                FullName = "John Doe",
                Email = "john.doe@example.com",
                PhoneNumber = "123456789",
                Specializations = new List<Specialization.Specialization>(),
                AvailabilitySlots = new List<AvailabilitySlot.AvailabilitySlot>()
            };
        }

        private List<ValidationResult> ValidateModel(Staff model)
        {
            var validationResults = new List<ValidationResult>();
            var validationContext = new ValidationContext(model, null, null);
            Validator.TryValidateObject(model, validationContext, validationResults, true);
            return validationResults;
        }

        [Fact]
        public void LicenseNumberId_WhenExceedsMaxLength_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.LicenseNumberId = new string('A', 16); // Exceeds max length of 15

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.LicenseNumberId)) && v.ErrorMessage.Contains("maximum length of '15'"));
        }

        [Fact]
        public void FirstName_WhenExceedsMaxLength_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.FirstName = new string('A', 16); // Exceeds max length of 15

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.FirstName)) && v.ErrorMessage.Contains("maximum length of '15'"));
        }

        [Fact]
        public void LastName_WhenExceedsMaxLength_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.LastName = new string('A', 16); // Exceeds max length of 15

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.LastName)) && v.ErrorMessage.Contains("maximum length of '15'"));
        }

        [Fact]
        public void FullName_WhenBelowMinLength_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.FullName = "Short"; // Below min length of 15

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.FullName)) && v.ErrorMessage.Contains("minimum length of '15'"));
        }

        [Fact]
        public void FullName_WhenExceedsMaxLength_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.FullName = new string('A', 51); // Exceeds max length of 50

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.FullName)) && v.ErrorMessage.Contains("maximum length of '50'"));
        }

        [Fact]
        public void Email_WhenInvalid_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.Email = "invalid-email"; // Invalid email format

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.Email)) && v.ErrorMessage.Contains("Invalid Email Address"));
        }

        [Fact]
        public void PhoneNumber_WhenNotNineDigits_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.PhoneNumber = "12345"; // Invalid phone number, not 9 digits

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.PhoneNumber)) && v.ErrorMessage.Contains("Phone number must be 9 digits"));
        }

        [Fact]
        public void LicenseNumberId_WhenNull_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.LicenseNumberId = null!; // Required field is null

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.LicenseNumberId)) && v.ErrorMessage.Contains("The LicenseNumberId field is required"));
        }

        [Fact]
        public void Email_WhenNull_ShouldFailValidation()
        {
            // Arrange
            var staff = CreateValidStaff();
            staff.Email = null!; // Required field is null

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Contains(results, v => v.MemberNames.Contains(nameof(staff.Email)) && v.ErrorMessage.Contains("The Email field is required"));
        }

        [Fact]
        public void ValidStaff_ShouldPassValidation()
        {
            // Arrange
            var staff = CreateValidStaff();

            // Act
            var results = ValidateModel(staff);

            // Assert
            Assert.Empty(results); // No validation errors
        }
    }
}
 */