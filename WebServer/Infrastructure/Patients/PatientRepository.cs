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

        // Generate a new Medical Record Number
        public string GenerateMedicalRecordNumber()
        {
            string actualYear = DateTime.Now.Year.ToString();
            string actualMonth = DateTime.Now.Month.ToString("D2");
            string sequentialPart = "000000";

            var mostRecentPatient = _context.Patients
                .OrderByDescending(p => p.MedicalRecordNumber)
                .FirstOrDefault();

            if (mostRecentPatient == null)
            {
                return $"{actualYear}{actualMonth}{sequentialPart}";
            }

            string latestYear = mostRecentPatient.MedicalRecordNumber[..4];
            string latestMonth = mostRecentPatient.MedicalRecordNumber.Substring(4, 2);

            if (latestYear == actualYear && latestMonth == actualMonth)
            {
                int nextSequenceNumber = int.Parse(mostRecentPatient.MedicalRecordNumber.Substring(6, 6)) + 1;
                string newSequentialPart = nextSequenceNumber.ToString("D6");
                return $"{latestYear}{latestMonth}{newSequentialPart}";

            }
            return $"{actualYear}{actualMonth}{sequentialPart}";
        }

    
    }
}
