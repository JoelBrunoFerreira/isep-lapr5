using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Specialization;

namespace WebServer.Infrastructure.Specialization;

public class SpecializationRepository : ISpecializationRepository
{
    private readonly ApplicationDbContext _context;

    // Constructor
    // ----------------------------------------------------------
    public SpecializationRepository(ApplicationDbContext context)
    {
        _context = context;
    }
    
    // Methods
    // -----------------------------------------------------------
    // GET
    public async Task<List<Domain.Specialization.Specialization>> GetAllAsync()
    {
        return await _context.Specializations.ToListAsync();
    }

    // GET by id
    public async Task<Domain.Specialization.Specialization?> GetByIdAsync(int id)
    {
        return await _context.Specializations.FindAsync(id);
    }

    // POST
    public async Task<Domain.Specialization.Specialization> CreateAsync(Domain.Specialization.Specialization specializationModel)
    {
        await _context.Specializations.AddAsync(specializationModel);
        await _context.SaveChangesAsync();
        return specializationModel;
    }

    // PUT
    public async Task<Domain.Specialization.Specialization?> UpdateAsync(int staffId, UpdateSpecializationRequestDto specializationModel)
    {
        var existingSpecialization = await _context.Specializations.FirstOrDefaultAsync(x => x.StaffId == staffId);
        
        if (existingSpecialization == null)
        {
            return null;
        }
        
        existingSpecialization.SpecializationTypes = specializationModel.SpecializationTypes;
        
        await _context.SaveChangesAsync();
        return existingSpecialization;
    }

    // DELETE
    public async Task<Domain.Specialization.Specialization?> DeleteAsync(int id)
    {
        var specializationModel = await _context.Specializations.FirstOrDefaultAsync(x => x.Id == id);
        
        if (specializationModel == null)
        {
            return null;
        }
        
        _context.Specializations.Remove(specializationModel);
        await _context.SaveChangesAsync();
        return specializationModel;
    }
}