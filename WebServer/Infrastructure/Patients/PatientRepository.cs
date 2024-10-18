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

        public async Task<List<Patient>> GetAllPatientsAsync()
        {
            return await _context.Set<Patient>().ToListAsync();
        }

        public async Task<Patient> GetPatientByIdAsync(string medicalRecordNumber)
        {
            return await _context.Set<Patient>().FindAsync(medicalRecordNumber) 
                   ?? throw new KeyNotFoundException($"Patient with medical record number '{medicalRecordNumber}' not found.");
        }

        public async Task AddPatientAsync(Patient patient)
        {
            await _context.Set<Patient>().AddAsync(patient);
            await _context.SaveChangesAsync();
        }

        public async Task UpdatePatientAsync(Patient patient)
        {
            _context.Set<Patient>().Update(patient);
            await _context.SaveChangesAsync();
        }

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
    }
}
