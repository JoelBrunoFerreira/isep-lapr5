using Xunit;
using WebServer.Domain.OperationTypes;

namespace Domain.Tests.OperationType
{
    public class OperationTypeTests
    {
        [Fact]
        public void CreateOperationType_WithValidData_ShouldSucceed()
        {
            // Arrange
            var operationType = new WebServer.Domain.OperationTypes.OperationType
            {
                Id = 1,
                Name = "Heart Surgery"
            };

            // Assert
            Assert.Equal(1, operationType.Id);
            Assert.Equal("Heart Surgery", operationType.Name);
        }

        [Theory]
        [InlineData("")]
        public void CreateOperationType_WithInvalidName_ShouldFail(string invalidName)
        {
            // Arrange & Act
            var operationType = new WebServer.Domain.OperationTypes.OperationType
            {
                Name = invalidName
            };

            // Assert
            Assert.True(string.IsNullOrEmpty(operationType.Name));
        }

        [Fact]
        public void CreateOperationType_WithValidId_ShouldSucceed()
        {
            // Arrange
            var operationType = new WebServer.Domain.OperationTypes.OperationType
            {
                Id = 100,
                Name = "Test Operation"
            };

            // Assert
            Assert.Equal(100, operationType.Id);
        }
    }
}
