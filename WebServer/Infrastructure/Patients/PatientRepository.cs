using System;
using System.Threading.Tasks;
using WebServer.Domain.Patients;
using Microsoft.EntityFrameworkCore;

namespace WebServer.Infrastructure.Patients;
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
            return await _context.Set<Patient>().FindAsync(medicalRecordNumber);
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
    }