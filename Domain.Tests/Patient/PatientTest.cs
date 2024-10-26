using System;
using Xunit;
using Moq; // For mocking dependencies
using WebServer.Domain.Patients;

namespace WebServer.Tests.Domain.Patients
{
    public class PatientFactoryTests
    {
        private readonly Mock<IPatientRepository> _mockPatientRepository;
        private readonly PatientFactory _patientFactory;

        public PatientFactoryTests()
        {
            // Setup a mock repository
            _mockPatientRepository = new Mock<IPatientRepository>();
            _mockPatientRepository.Setup(repo => repo.GenerateMedicalRecordNumber()).Returns("202410000000");

            // Initialize the PatientFactory with the mocked repository
            _patientFactory = new PatientFactory(_mockPatientRepository.Object);
        }
        [Fact]
        public void CreateNewPatient_InvalidPhoneNumberLength1_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "123", // Invalid Phone Number length < 9
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Invalid Phone Number provided", exception.Message);
        }
        [Fact]
        public void CreateNewPatient_InvalidPhoneNumberLength2_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "1234567890", // Invalid Phone Number length > 9
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Invalid Phone Number provided", exception.Message);
        }
        [Fact]
        public void CreateNewPatient_InvalidPhoneNumberNULL_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "", // Invalid Phone Number
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Invalid Phone Number provided", exception.Message);
        }
        [Fact]
        public void CreateNewPatient_InvalidPhoneNumberString_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "abcde", // Invalid Phone Number
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Invalid Phone Number provided", exception.Message);
        }
        [Fact]
        public void CreateNewPatient_InvalidEmergencyContact_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "123456789",
                EmergencyContact = "abc", // Invalid Emergency Contact
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Invalid Emergency Contact provided", exception.Message);
        }

        [Fact]
        public void CreateNewPatient_DateOfBirthToday_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "John Doe",
                PhoneNumber = "123456789", // Valid Phone Number
                EmergencyContact = "987654321", // Valid Emergency Contact
                DateOfBirth = DateTime.Today, // Invalid: Today
                Gender = "Male",
                Email = "john.doe@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Date of Birth cannot be today or in the future", exception.Message);
        }

        [Fact]
        public void CreateNewPatient_DateOfBirthInFuture_ThrowsArgumentException()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Smith",
                PhoneNumber = "123456789", // Valid Phone Number
                EmergencyContact = "987654321", // Valid Emergency Contact
                DateOfBirth = DateTime.Today.AddDays(1), // Invalid: Future date
                Gender = "Female",
                Email = "jane.smith@example.com"
            };

            // Act & Assert
            var exception = Assert.Throws<ArgumentException>(() => _patientFactory.CreateNewPatient(patientDTO));
            Assert.Equal("Date of Birth cannot be today or in the future", exception.Message);
        }
        [Fact]
        public void CreateNewPatient_ValidDTO_ReturnsPatient()
        {
            // Arrange
            var patientDTO = new PatientDTO
            {
                FullName = "Jane Doe",
                PhoneNumber = "123456789",
                EmergencyContact = "987654321",
                DateOfBirth = new DateTime(1990, 5, 1),
                Gender = "Female",
                Email = "jane.smith@example.com",
                MedicalRecord = "Medical history data"
            };

            // Act
            var patient = _patientFactory.CreateNewPatient(patientDTO);

            // Assert
            Assert.NotNull(patient);
            Assert.Equal("Jane Doe", patient.FullName);
            Assert.Equal("Jane", patient.FirstName);
            Assert.Equal("Doe", patient.LastName);
            Assert.Equal("123456789", patient.PhoneNumber);
            Assert.Equal("987654321", patient.EmergencyContact);
            Assert.Equal("202410000000", patient.MedicalRecordNumber);
        }
    }
}
