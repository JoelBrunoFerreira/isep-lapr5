using WebServer.Domain.PatientsLog;
using WebServer.Domain.Patients;

namespace WebServer.Infrastructure.PatientsLog;

using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;

public class PatientLogRepository : IPatientLogRepository
{
    private readonly ApplicationDbContext _context;

    public PatientLogRepository(ApplicationDbContext context){
        _context = context;
    }

    //POST
    public async Task AddLogAsync(PatientLog auditLog)
    {
        await _context.Set<PatientLog>().AddAsync(auditLog);
        await _context.SaveChangesAsync();
    }

    //GET all
    public async Task<List<PatientLog>> GetLogsForPatientAsync(string medicalRecordNumber)
    {
        return await _context.Set<PatientLog>().ToListAsync();
    }
}
