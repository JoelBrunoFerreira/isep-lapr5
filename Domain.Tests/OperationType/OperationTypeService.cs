using Moq;
using Xunit;
using WebServer.Domain.OperationTypes;
using WebServer.Domain.OperationTypes.interfaces;

namespace Domain.Tests.OperationType
{
    public class OperationTypeServiceTests
    {
        private readonly Mock<IOperationTypeRepository> _mockRepository;
        private readonly OperationTypeService _service;

        public OperationTypeServiceTests()
        {
            _mockRepository = new Mock<IOperationTypeRepository>();
            _service = new OperationTypeService(_mockRepository.Object);
        }

        [Fact]
        public async Task GetAllOperationTypes_ShouldReturnListOfOperationTypes()
        {
            // Arrange
            var operationTypes = new List<WebServer.Domain.OperationTypes.OperationType>
            {
                new() { Id = 1, Name = "Surgery Type 1" },
                new() { Id = 2, Name = "Surgery Type 2" }
            };
            _mockRepository.Setup(r => r.GetAllOperationTypes())
                .Returns(Task.FromResult(operationTypes));

            // Act
            var result = await _service.GetAllOperationTypes();

            // Assert
            Assert.Equal(2, result.Count);
            Assert.Equal("Surgery Type 1", result[0].Name);
        }

        [Fact]
        public async Task GetOperationTypeById_ShouldReturnOperationType()
        {
            // Arrange
            var operationType = new WebServer.Domain.OperationTypes.OperationType { Id = 1, Name = "Test Surgery" };
            _mockRepository.Setup(r => r.GetOperationTypeById(1))
                .Returns(Task.FromResult(operationType));

            // Act
            var result = await _service.GetOperationTypeById(1);

            // Assert
            Assert.Equal("Test Surgery", result.Name);
        }

        [Fact]
        public async Task DeleteOperationType_ShouldReturnTrue_WhenSuccessful()
        {
            // Arrange
            _mockRepository.Setup(r => r.DeleteOperationType(1))
                .Returns(Task.FromResult(true));

            // Act
            var result = await _service.DeleteOperationType(1);

            // Assert
            Assert.True(result);
        }
    }
}
