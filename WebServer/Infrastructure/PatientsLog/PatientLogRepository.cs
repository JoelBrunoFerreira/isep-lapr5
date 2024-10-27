using WebServer.Domain.PatientsLog;
using WebServer.Domain.Patients;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

namespace WebServer.Infrastructure.PatientsLog
{
    public class PatientLogRepository : IPatientLogRepository
    {
        private readonly ApplicationDbContext _context;

        public PatientLogRepository(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task AddLogAsync(PatientLog auditLog)
        {
            await _context.Set<PatientLog>().AddAsync(auditLog);
            await _context.SaveChangesAsync();
        }

        public async Task<List<PatientLog>> GetLogsForPatientAsync(string medicalRecordNumber)
        {
            return await _context.Set<PatientLog>()
                .Where(log => log.MedicalRecordNumber == medicalRecordNumber)
                .ToListAsync();
        }
    }
}
