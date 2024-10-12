using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Patients;
using WebServer.Infrastructure.Shared;

namespace WebServer.Infrastructure.Patients;


public class PatientRepository : BaseRepository<Patient, MedicalRecordNumber>, IPatientRepository
{
    public PatientRepository(DbSet<Patient> objs) : base(objs)
    {
    }
}