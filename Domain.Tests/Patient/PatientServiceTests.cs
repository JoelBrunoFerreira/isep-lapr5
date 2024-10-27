using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Moq;
using Xunit;
using WebServer.Domain.Patients; // Ensure this is the correct namespace
using WebServer.Infrastructure.PatientsLog;
using WebServer.Infrastructure.Patients;
using WebServer.Domain.PatientsLog;
using System.Collections.Generic;

namespace Domain.Tests.Patient
{
    public class PatientServiceTests
    {
        private readonly Mock<IPatientRepository> _mockPatientRepository;
        private readonly Mock<IPatientLogService> _mockPatientLogService;
        private readonly PatientFactory _patientFactory;
        private readonly PatientService _patientService;

        public PatientServiceTests()
        {
            _mockPatientRepository = new Mock<IPatientRepository>();
            _mockPatientLogService = new Mock<IPatientLogService>();
            _patientFactory = new PatientFactory(_mockPatientRepository.Object);
            _patientService = new PatientService(_mockPatientRepository.Object, _patientFactory, _mockPatientLogService.Object);
        }

        [Fact]
        public async Task GetAllPatientsAsync_ReturnsListOfPatients()
        {
            // Arrange
            var patients = new List<WebServer.Domain.Patients.Patient>
            {
                new WebServer.Domain.Patients.Patient { FullName = "John Doe", MedicalRecordNumber = "202410000001" },
                new WebServer.Domain.Patients.Patient { FullName = "Jane Smith", MedicalRecordNumber = "202410000002" }
            };

            _mockPatientRepository.Setup(repo => repo.GetAllPatientsAsync()).ReturnsAsync(patients);

            // Act
            var result = await _patientService.GetAllPatientsAsync();

            // Assert
            Assert.NotNull(result);
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public async Task GetPatientByIdAsync_ValidId_ReturnsPatient()
        {
            // Arrange
            var patient = new WebServer.Domain.Patients.Patient { FullName = "John Doe", MedicalRecordNumber = "202410000001" };
            _mockPatientRepository.Setup(repo => repo.GetPatientByIdAsync("202410000001")).ReturnsAsync(patient);

            // Act
            var result = await _patientService.GetPatientByIdAsync("202410000001");

            // Assert
            Assert.NotNull(result);
        }

        [Fact]
        public async Task GetPatientByIdAsync_InvalidId_ThrowsKeyNotFoundException()
        {
            // Arrange
            _mockPatientRepository.Setup(repo => repo.GetPatientByIdAsync("202410000001")).ReturnsAsync((WebServer.Domain.Patients.Patient)null);

            // Act & Assert
            await Assert.ThrowsAsync<KeyNotFoundException>(() => _patientService.GetPatientByIdAsync("202410000001"));
        }

        [Fact]
        public async Task AddPatientAsync_ValidPatient_AddsPatient()
        {
            // Arrange
            var patientDto = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "123456789",
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.doe@example.com"
            };

            var newPatient = new WebServer.Domain.Patients.Patient { FullName = "Jane Doe", MedicalRecordNumber = "202410000001" };
            _mockPatientRepository.Setup(repo => repo.GenerateMedicalRecordNumber()).Returns("202410000001");
            _mockPatientRepository.Setup(repo => repo.AddPatientAsync(It.IsAny<WebServer.Domain.Patients.Patient>())).Returns(Task.CompletedTask);

            // Act
            var result = await _patientService.AddPatientAsync(patientDto);

            // Assert
            Assert.NotNull(result);
            _mockPatientLogService.Verify(log => log.LogPatientChangeAsync(It.IsAny<WebServer.Domain.Patients.Patient>(), It.IsAny<WebServer.Domain.Patients.Patient>(), "POST", "TODO"), Times.Once);
        }

        [Fact]
        public async Task DeletePatientAsync_ValidId_DeletesPatient()
        {
            // Arrange
            var existingPatient = new WebServer.Domain.Patients.Patient { MedicalRecordNumber = "202410000001", FullName = "John Doe" };
            _mockPatientRepository.Setup(repo => repo.GetPatientByIdAsync("202410000001")).ReturnsAsync(existingPatient);
            _mockPatientRepository.Setup(repo => repo.DeletePatientAsync("202410000001")).Returns(Task.CompletedTask);

            // Act
            await _patientService.DeletePatientAsync("202410000001");

            // Assert
            _mockPatientLogService.Verify(log => log.LogPatientChangeAsync(existingPatient, existingPatient, "DELETE", "TODO"), Times.Once);
        }

        [Fact]
        public async Task SearchPatientsAsync_NoCriteria_ReturnsAllPatients()
        {
            // Arrange
            var patients = new List<WebServer.Domain.Patients.Patient>
            {
                new WebServer.Domain.Patients.Patient { FullName = "John Doe", MedicalRecordNumber = "202410000001" },
                new WebServer.Domain.Patients.Patient { FullName = "Jane Smith", MedicalRecordNumber = "202410000002" }
            };
            _mockPatientRepository.Setup(repo => repo.GetAllPatientsAsync()).ReturnsAsync(patients);

            var searchDto = new PatientSearchDTO();

            // Act
            var result = await _patientService.SearchPatientsAsync(searchDto);

            // Assert
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public async Task VerifyPatientProfileExistsAsync_ValidData_ReturnsPatient()
        {
            // Arrange
            var existingPatient = new WebServer.Domain.Patients.Patient { FullName = "Jane Doe", Email = "jane.doe@example.com", PhoneNumber = "123456789" };
            _mockPatientRepository.Setup(repo => repo.GetPatientByEmailAndPhoneNumberAsync("jane.doe@example.com", "123456789")).ReturnsAsync(existingPatient);

            // Act
            var result = await _patientService.VerifyPatientProfileExistsAsync("jane.doe@example.com", "123456789");

            // Assert
            Assert.NotNull(result);
        }

        [Fact]
        public async Task GetPatientIdByFullName_ValidName_ReturnsId()
        {
            // Arrange
            _mockPatientRepository.Setup(repo => repo.GetPatientIdByNameAsync("John Doe")).ReturnsAsync("202410000001");

            // Act
            var result = await _patientService.GetPatientIdByFullName("John Doe");

            // Assert
            Assert.Equal("202410000001", result);
        }

        [Fact]
        public void CreatePatientCopy_CopiesAllProperties()
        {
            // Arrange
            var existingPatient = new WebServer.Domain.Patients.Patient
            {
                MedicalRecordNumber = "202410000001",
                FullName = "John Doe",
                FirstName = "John",
                LastName = "Doe",
                DateOfBirth = new DateTime(1990, 1, 1),
                Gender = Genders.Male,
                Email = "john.doe@example.com",
                PhoneNumber = "123456789",
                EmergencyContact = "987654321",
                MedicalRecord = "Some medical history"
            };

            // Act
            var patientCopy = _patientService.CreatePatientCopy(existingPatient);

            // Assert
            Assert.NotNull(patientCopy);
            Assert.Equal(existingPatient.MedicalRecordNumber, patientCopy.MedicalRecordNumber);
            Assert.Equal(existingPatient.FullName, patientCopy.FullName);
            Assert.Equal(existingPatient.FirstName, patientCopy.FirstName);
            Assert.Equal(existingPatient.LastName, patientCopy.LastName);
            Assert.Equal(existingPatient.DateOfBirth, patientCopy.DateOfBirth);
            Assert.Equal(existingPatient.Gender, patientCopy.Gender);
            Assert.Equal(existingPatient.Email, patientCopy.Email);
            Assert.Equal(existingPatient.PhoneNumber, patientCopy.PhoneNumber);
            Assert.Equal(existingPatient.EmergencyContact, patientCopy.EmergencyContact);
            Assert.Equal(existingPatient.MedicalRecord, patientCopy.MedicalRecord);
            Assert.Equal(existingPatient.Appointments.Count, patientCopy.Appointments.Count); // Assuming appointments are shallow copied
        }

        [Fact]
        public void CreatePatientCopy_DoesNotModifyOriginalPatient()
        {
            // Arrange
            var existingPatient = new WebServer.Domain.Patients.Patient
            {
                MedicalRecordNumber = "202410000001",
                FullName = "John Doe",
                FirstName = "John",
                LastName = "Doe",
                DateOfBirth = new DateTime(1990, 1, 1),
                Gender = Genders.Male,
                Email = "john.doe@example.com",
                PhoneNumber = "123456789",
                EmergencyContact = "987654321",
                MedicalRecord = "Some medical history"
            };

            // Act
            var patientCopy = _patientService.CreatePatientCopy(existingPatient);

            // Modify the copy
            patientCopy.FullName = "Jane Doe";

            // Assert
            Assert.NotEqual(existingPatient.FullName, patientCopy.FullName);
            Assert.Equal("John Doe", existingPatient.FullName);
        }
    }
}
