using System;
using WebServer.Domain.Patients;
using Xunit;

namespace WebServer.Tests.Domain.Patients
{
    public class NameHelperTests
    {
        [Theory]
        [InlineData("Yoshii Toranaga", "Yoshii")]
        [InlineData("Lady Mariko", "Lady")]
        [InlineData("  Kashigi Yabushige  ", "Kashigi")] // Test with extra spaces
        [InlineData("Ochiba no Kata", "Ochiba")]     // Test with 3 names
        public void GetFirstName_ValidFullName_ReturnsFirstName(string fullName, string expectedFirstName)
        {
            // Act
            var firstName = NameHelper.GetFirstName(fullName);

            // Assert
            Assert.Equal(expectedFirstName, firstName);
        }

        [Theory]
        [InlineData("Agente Smith", "Smith")]
        [InlineData("Sarah Connor", "Connor")]
        [InlineData("  Kyle Reese  ", "Reese")] 
        [InlineData("Mr Thomas Anderson", "Anderson")]    
        public void GetLastName_ValidFullName_ReturnsLastName(string fullName, string expectedLastName)
        {
            // Act
            var lastName = NameHelper.GetLastName(fullName);

            // Assert
            Assert.Equal(expectedLastName, lastName);
        }

        [Theory]
        [InlineData("")]
        [InlineData(" ")]
        [InlineData("Tarzan")]
        [InlineData("   Tarzan   ")] // Only one name with spaces
        public void GetFirstName_InvalidFullName_ThrowsArgumentException(string invalidFullName)
        {
            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => NameHelper.GetFirstName(invalidFullName));
            Assert.Equal("Please provide a valid full name. (min 2 names)", exception.Message);
        }

        [Theory]
        [InlineData("")]
        [InlineData(" ")]
        [InlineData("Jane")]
        [InlineData("   Jane   ")] 
        public void GetLastName_InvalidFullName_ThrowsArgumentException(string invalidFullName)
        {
            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => NameHelper.GetLastName(invalidFullName));
            Assert.Equal("Please provide a valid full name. (min 2 names)", exception.Message);
        }
    }
}
