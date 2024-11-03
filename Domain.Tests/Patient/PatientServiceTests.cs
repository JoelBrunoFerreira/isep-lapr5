using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Moq;
using Xunit;
using WebServer.Domain.Patients;
using WebServer.Infrastructure.PatientsLog;
using WebServer.Infrastructure.Patients;
using WebServer.Domain.PatientsLog;

namespace Domain.Tests.Patient
{
    public class PatientServiceTests
    {
        private readonly Mock<IPatientRepository> _mockPatientRepository;
        private readonly Mock<IPatientLogService> _mockPatientLogService;
        private readonly PatientFactory _patientFactory;
        private readonly PatientService _patientService;

         // Dummy methods
        private WebServer.Domain.Patients.Patient DummyPatient() => new WebServer.Domain.Patients.Patient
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

        private List<WebServer.Domain.Patients.Patient> DummyPatientsList() => new List<WebServer.Domain.Patients.Patient>
        {
            DummyPatient(),
            new WebServer.Domain.Patients.Patient
            {
                MedicalRecordNumber = "202410000002",
                FullName = "Jane Smith",
                FirstName = "Jane",
                LastName = "Smith",
                DateOfBirth = new DateTime(1985, 2, 2),
                Gender = Genders.Female,
                Email = "jane.smith@example.com",
                PhoneNumber = "987654321",
                EmergencyContact = "123456789",
                MedicalRecord = "Another medical history"
            }
        };

        private PatientDTO DummyPatientDTO() => new PatientDTO
        {
            FullName = "Jane Doe",
            PhoneNumber = "123456789",
            EmergencyContact = "987654321",
            DateOfBirth = new DateTime(1990, 5, 1),
            Gender = "Female",
            Email = "jane.doe@example.com"
        };

        private PatientSearchDTO DummyPatientSearchDTO() => new PatientSearchDTO();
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
            var patients = DummyPatientsList();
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
            var patient = DummyPatient();
            _mockPatientRepository.Setup(repo => repo.GetPatientByIdAsync(patient.MedicalRecordNumber)).ReturnsAsync(patient);

            // Act
            var result = await _patientService.GetPatientByIdAsync(patient.MedicalRecordNumber);

            // Assert
            Assert.NotNull(result);
        }

        [Fact]
        public async Task AddPatientAsync_ValidPatient_AddsPatient()
        {
            // Arrange
            var patientDto = DummyPatientDTO();
            var newPatient = DummyPatient();
            _mockPatientRepository.Setup(repo => repo.GenerateMedicalRecordNumber()).Returns(newPatient.MedicalRecordNumber);
            _mockPatientRepository.Setup(repo => repo.AddPatientAsync(It.IsAny<WebServer.Domain.Patients.Patient>())).Returns(Task.CompletedTask);

            // Act
            var result = await _patientService.AddPatientAsync(patientDto);

            // Assert
            Assert.NotNull(result); }

        [Fact]
        public async Task SearchPatientsAsync_NoCriteria_ReturnsAllPatients()
        {
            // Arrange
            var patients = DummyPatientsList();
            _mockPatientRepository.Setup(repo => repo.GetAllPatientsAsync()).ReturnsAsync(patients);
            var searchDto = DummyPatientSearchDTO();

            // Act
            var result = await _patientService.SearchPatientsAsync(searchDto);

            // Assert
            Assert.Equal(2, result.Count);
        }

        [Fact]
        public async Task VerifyPatientProfileExistsAsync_ValidData_ReturnsPatient()
        {
            // Arrange
            var existingPatient = DummyPatient();
            _mockPatientRepository.Setup(repo => repo.GetPatientByEmailAndPhoneNumberAsync(existingPatient.Email, existingPatient.PhoneNumber)).ReturnsAsync(existingPatient);

            // Act
            var result = await _patientService.VerifyPatientProfileExistsAsync(existingPatient.Email, existingPatient.PhoneNumber);

            // Assert
            Assert.NotNull(result);
        }

        [Fact]
        public async Task GetPatientIdByFullName_ValidName_ReturnsId()
        {
            // Arrange
            var patient = DummyPatient();
            _mockPatientRepository.Setup(repo => repo.GetPatientIdByNameAsync(patient.FullName)).ReturnsAsync(patient.MedicalRecordNumber);

            // Act
            var result = await _patientService.GetPatientIdByFullName(patient.FullName);

            // Assert
            Assert.Equal(patient.MedicalRecordNumber, result);
        }

        [Fact]
        public void CreatePatientCopy_CopiesAllProperties()
        {
            // Arrange
            var existingPatient = DummyPatient();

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
            var existingPatient = DummyPatient();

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
