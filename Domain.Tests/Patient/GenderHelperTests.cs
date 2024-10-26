using System;
using WebServer.Domain.Patients;
using Xunit;

namespace WebServer.Tests.Domain.Patients
{
    public class GenderHelperTests
    {
        [Theory]
        [InlineData("Male", Genders.Male)]
        [InlineData("Female", Genders.Female)]
        [InlineData("Other", Genders.Other)]
        [InlineData("male", Genders.Male)] // Case insensitive
        [InlineData("FEMALE", Genders.Female)] // Case insensitive
        [InlineData("other", Genders.Other)] // Case insensitive
        public void GetGender_ValidGenderString_ReturnsExpectedGender(string inputGender, Genders expectedGender)
        {
            // Act
            var result = GenderHelper.GetGender(inputGender);

            // Assert
            Assert.Equal(expectedGender, result);
        }

        [Theory]
        [InlineData("InvalidGender")]
        [InlineData("")] // Uncommented to test empty string
        [InlineData("123")]
        public void GetGender_InvalidGenderString_ThrowsArgumentException(string invalidGender)
        {
            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => GenderHelper.GetGender(invalidGender));
            Assert.Equal($"Invalid gender value provided: {invalidGender}", exception.Message);
        }
    }
}
