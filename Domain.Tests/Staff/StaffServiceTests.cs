/* using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Moq;
using WebServer.Domain.Staff;
using Xunit;

namespace Domain.Tests.Staff

{
    public class StaffServiceTests
    {
        private readonly Mock<IStaffRepository> _staffRepositoryMock;
        private readonly StaffService _staffService;

        public StaffServiceTests()
        {
            _staffRepositoryMock = new Mock<IStaffRepository>();
            _staffService = new StaffService(_staffRepositoryMock.Object);
        }

        [Fact]
        public async Task GetAllAsync_ShouldReturnListOfStaff()
        {
            // Arrange
            var mockStaffList = new List<Staff> { new Staff { Id = 1, Name = "John Doe" } };
            _staffRepositoryMock.Setup(repo => repo.GetAllAsync()).ReturnsAsync(mockStaffList);

            // Act
            var result = await _staffService.GetAllAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Single(result);
            Assert.Equal("John Doe", result[0].Name);
        }

        [Fact]
        public async Task GetByIdAsync_ValidId_ShouldReturnStaffDto()
        {
            // Arrange
            var mockStaff = new Staff { Id = 1, Name = "John Doe" };
            _staffRepositoryMock.Setup(repo => repo.GetByIdAsync(1)).ReturnsAsync(mockStaff);

            // Act
            var result = await _staffService.GetByIdAsync(1);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(1, result?.Id);
            Assert.Equal("John Doe", result?.Name);
        }

        [Fact]
        public async Task GetByIdAsync_InvalidId_ShouldReturnNull()
        {
            // Arrange
            _staffRepositoryMock.Setup(repo => repo.GetByIdAsync(999)).ReturnsAsync((Staff?)null);

            // Act
            var result = await _staffService.GetByIdAsync(999);

            // Assert
            Assert.Null(result);
        }

        [Fact]
        public async Task CreateAsync_ValidStaffRequest_ShouldReturnCreatedStaffDto()
        {
            // Arrange
            var createRequest = new CreateStaffRequestDto { Name = "John Doe" };
            var mockCreatedStaff = new Staff { Id = 1, Name = "John Doe" };
            _staffRepositoryMock.Setup(repo => repo.CreateAsync(It.IsAny<Staff>())).ReturnsAsync(mockCreatedStaff);

            // Act
            var result = await _staffService.CreateAsync(createRequest);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(1, result.Id);
            Assert.Equal("John Doe", result.Name);
        }

        [Fact]
        public async Task UpdateAsync_ValidId_ShouldReturnUpdatedStaffDto()
        {
            // Arrange
            var updateRequest = new UpdateStaffRequestDto { Name = "Jane Doe" };
            var mockUpdatedStaff = new Staff { Id = 1, Name = "Jane Doe" };
            _staffRepositoryMock.Setup(repo => repo.UpdateAsync(1, updateRequest)).ReturnsAsync(mockUpdatedStaff);

            // Act
            var result = await _staffService.UpdateAsync(1, updateRequest);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(1, result?.Id);
            Assert.Equal("Jane Doe", result?.Name);
        }

        [Fact]
        public async Task UpdateAsync_InvalidId_ShouldReturnNull()
        {
            // Arrange
            var updateRequest = new UpdateStaffRequestDto { Name = "Jane Doe" };
            _staffRepositoryMock.Setup(repo => repo.UpdateAsync(999, updateRequest)).ReturnsAsync((Staff?)null);

            // Act
            var result = await _staffService.UpdateAsync(999, updateRequest);

            // Assert
            Assert.Null(result);
        }

        [Fact]
        public async Task PatchAsync_ValidId_ShouldReturnPatchedStaffDto()
        {
            // Arrange
            var patchRequest = new PatchStaffRequestDto { Email = "jane.doe@example.com" };
            var mockPatchedStaff = new Staff { Id = 1, Email = "jane.doe@example.com" };
            _staffRepositoryMock.Setup(repo => repo.PatchAsync(1, patchRequest)).ReturnsAsync(mockPatchedStaff);

            // Act
            var result = await _staffService.PatchAsync(1, patchRequest);

            // Assert
            Assert.NotNull(result);
            Assert.Equal(1, result?.Id);
            Assert.Equal("jane.doe@example.com", result?.Email);
        }

        [Fact]
        public async Task DeleteAsync_ValidId_ShouldReturnTrue()
        {
            // Arrange
            var mockDeletedStaff = new Staff { Id = 1, Name = "John Doe" };
            _staffRepositoryMock.Setup(repo => repo.DeleteAsync(1)).ReturnsAsync(mockDeletedStaff);

            // Act
            var result = await _staffService.DeleteAsync(1);

            // Assert
            Assert.True(result);
        }

        [Fact]
        public async Task DeleteAsync_InvalidId_ShouldReturnFalse()
        {
            // Arrange
            _staffRepositoryMock.Setup(repo => repo.DeleteAsync(999)).ReturnsAsync((Staff?)null);

            // Act
            var result = await _staffService.DeleteAsync(999);

            // Assert
            Assert.False(result);
        }

        [Fact]
        public async Task SearchStaff_WithValidFilters_ShouldReturnMatchingStaff()
        {
            // Arrange
            var mockSearchResults = new List<Staff> { new Staff { Id = 1, FirstName = "Jane", LastName = "Doe" } };
            _staffRepositoryMock.Setup(repo => repo.SearchStaffAsync(1, "1234", "Jane", "Doe", "Jane Doe", "jane@example.com", "1234567890"))
                .ReturnsAsync(mockSearchResults);

            // Act
            var result = await _staffService.SearchStaff(1, "1234", "Jane", "Doe", "Jane Doe", "jane@example.com", "1234567890");

            // Assert
            Assert.NotNull(result);
            Assert.Single(result);
            Assert.Equal("Jane", result[0].FirstName);
            Assert.Equal("Doe", result[0].LastName);
        }

        [Fact]
        public async Task SearchStaff_WithNoFilters_ShouldReturnAllStaff()
        {
            // Arrange
            var mockAllStaff = new List<Staff> { new Staff { Id = 1, Name = "John Doe" } };
            _staffRepositoryMock.Setup(repo => repo.GetAllAsync()).ReturnsAsync(mockAllStaff);

            // Act
            var result = await _staffService.SearchStaff(0, "", "", "", "", "", "");

            // Assert
            Assert.NotNull(result);
            Assert.Single(result);
            Assert.Equal("John Doe", result[0].Name);
        }
    }
}
 */