using System;
using System.Text.RegularExpressions;

namespace WebServer.Domain.Patients
{
    public class PatientFactory
    {
        private readonly IPatientRepository _patientRepository;

        public PatientFactory(IPatientRepository patientRepository)
        {
            _patientRepository = patientRepository;
        }

        public Patient CreateNewPatient(PatientDTO patientDTO, string medicalRecordNumber)
        {
            // Validate the DTO (throws an exception if validation fails)
            ValidateDTO(patientDTO);
            // Verify if the patient already exists
            if (_patientRepository.GetPatientByEmailAndPhoneNumberAsync(patientDTO.Email, patientDTO.PhoneNumber).Result != null){
                throw new ArgumentException("Patient with the same email or phone number already exists.");
            }
    

            // Create and return a new patient entity
            return new Patient
            {
                MedicalRecordNumber = medicalRecordNumber,
                FullName = patientDTO.FullName,
                FirstName = NameHelper.GetFirstName(patientDTO.FullName),
                LastName = NameHelper.GetLastName(patientDTO.FullName),
                DateOfBirth = patientDTO.DateOfBirth,
                Gender = GenderHelper.GetGender(patientDTO.Gender),
                PhoneNumber = patientDTO.PhoneNumber,
                Email = patientDTO.Email,
                EmergencyContact = patientDTO.EmergencyContact,
                MedicalRecord = patientDTO.MedicalRecord
            };
        }

        private void ValidateDTO(PatientDTO patientDTO)
        {

            // Validate Phone Number
            if (string.IsNullOrWhiteSpace(patientDTO.PhoneNumber) || !IsValidPhoneNumber(patientDTO.PhoneNumber))
            {
                throw new ArgumentException("Please provide a valid Phone Number! (9 digits)");
            }

            // Validate Emergency Contact
            if (string.IsNullOrWhiteSpace(patientDTO.EmergencyContact) || !IsValidPhoneNumber(patientDTO.EmergencyContact))
            {
                throw new ArgumentException("Please provide a valid Emergency Contact Number! (9 digits)");
            }
            // Validate Date of Birth
            if (patientDTO.DateOfBirth >= DateTime.Today)
            {
                throw new ArgumentException("Please provide a valid Date of Birth! (cannot be today or in the future)");
            }
        }
        private bool IsValidPhoneNumber(string phoneNumber)
        {
            // Example: valid phone numbers contain exactly 10 digits
            return Regex.IsMatch(phoneNumber, @"^\d{9}$");
        }
    }
}
