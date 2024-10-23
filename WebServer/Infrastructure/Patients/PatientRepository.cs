using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Patients;

namespace WebServer.Infrastructure.Patients
{
    public class PatientRepository : IPatientRepository
    {
        private readonly ApplicationDbContext _context;

        public PatientRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        //GET all
        public async Task<List<Patient>> GetAllPatientsAsync()
        {
            return await _context.Set<Patient>().ToListAsync();
        }

        //GET by ID
        public async Task<Patient> GetPatientByIdAsync(string medicalRecordNumber)
        {
            return await _context.Set<Patient>().FindAsync(medicalRecordNumber)
                   ?? throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");
        }

        //POST
        public async Task AddPatientAsync(Patient patient)
        {
            await _context.Set<Patient>().AddAsync(patient);
            await _context.SaveChangesAsync();
        }

        //PUT
        public async Task UpdatePatientAsync(Patient patient)
        {
            _context.Set<Patient>().Update(patient);
            await _context.SaveChangesAsync();
        }

        //DELETE
        public async Task DeletePatientAsync(string medicalRecordNumber)
        {
            var patient = await GetPatientByIdAsync(medicalRecordNumber);
            if (patient != null)
            {
                _context.Set<Patient>().Remove(patient);
                await _context.SaveChangesAsync();
            }
        }

        public int GetNextSequenceNumber()
        {
            var mostRecentPatient = _context.Patients
                .OrderByDescending(p => p.MedicalRecordNumber)
                .FirstOrDefault();

            if (mostRecentPatient == null)
            {
                return 0; // Start with the first sequence number if no patients exist
            }

            string latestMedicalRecordNumber = mostRecentPatient.MedicalRecordNumber;
            string sequentialPart = latestMedicalRecordNumber.Substring(6, 6); // Assuming this is the sequential part of the number
            return int.Parse(sequentialPart) + 1;
        }

        // PATCH
        public async Task<Patient?> PatchAsync(string id, PatchPatientDTO patchDTO)
        {
            var existingPatient = await _context.Patients.FirstOrDefaultAsync(x => x.MedicalRecordNumber.Equals(id));

            if (existingPatient == null)
            {
                return null;
            }

            // Will Update only the fields that were sent in the DTO (not null)
            if (!string.IsNullOrEmpty(patchDTO.FullName))
            {
                existingPatient.FullName = patchDTO.FullName;
                existingPatient.FirstName = NameHelper.GetFirstName(patchDTO.FullName);
                existingPatient.LastName = NameHelper.GetLastName(patchDTO.FullName);
            }

            if (patchDTO.DateOfBirth != null)
            {
                existingPatient.DateOfBirth = (DateTime)patchDTO.DateOfBirth;
            }

            if (!string.IsNullOrEmpty(patchDTO.Gender))
            {
                existingPatient.Gender = GenderHelper.GetGender(patchDTO.Gender);
            }

            if (!string.IsNullOrEmpty(patchDTO.PhoneNumber))
            {
                existingPatient.PhoneNumber = patchDTO.PhoneNumber;
            }
            if (!string.IsNullOrEmpty(patchDTO.Email))
            {
                existingPatient.Email = patchDTO.Email;
            }

            if (!string.IsNullOrEmpty(patchDTO.EmergencyContact))
            {
                existingPatient.EmergencyContact = patchDTO.EmergencyContact;
            }

            if (!string.IsNullOrEmpty(patchDTO.MedicalRecord))
            {
                existingPatient.MedicalRecord = patchDTO.MedicalRecord;
            }

            await _context.SaveChangesAsync();
            return existingPatient;
        }
    }
}
