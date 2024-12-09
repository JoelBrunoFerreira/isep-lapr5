using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using WebServer.Domain.SurgeryTypes;

namespace WebServer.Infrastructure.SurgeryTypes;

public class SurgeryTypeRepository : ISurgeryTypeRepository
{


    private readonly ApplicationDbContext _context;

    // Constructor
    // -------------------------------------
    public SurgeryTypeRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    // Methods
    // ------------------------------------

    // GET
    public async Task<List<Domain.SurgeryTypes.SurgeryType>> GetAllAsync()
    {
        return await _context.SurgeryTypes.ToListAsync();
    }

    // GET by id

    public async Task<Domain.SurgeryTypes.SurgeryType?> GetByIdAsync(int id)
    {
        return await _context.SurgeryTypes.FindAsync(id);
    }

    // POST
    public async Task<Domain.SurgeryTypes.SurgeryType> CreateAsync(Domain.SurgeryTypes.SurgeryType surgeryType)
    {
        await _context.SurgeryTypes.AddAsync(surgeryType);
        await _context.SaveChangesAsync();
        return surgeryType;
    }
    // PATCH
    public async Task<SurgeryType?> PatchAsync(int id, SurgeryType surgeryTypePatch)
    {
        var existingSurgeryType = await _context.SurgeryTypes.FirstOrDefaultAsync(x => x.SurgeryTypeId.Equals(id));

        if (existingSurgeryType == null)
        {
            return null;
        }

        // Will Update only the fields that were sent in the DTO (not null)
        if (!string.IsNullOrEmpty(surgeryTypePatch.InternalCode))
        {
            existingSurgeryType.InternalCode = surgeryTypePatch.InternalCode;
        }

        if (!string.IsNullOrEmpty(surgeryTypePatch.Designation))
        {
            existingSurgeryType.Designation = surgeryTypePatch.Designation;
        }

        if (!string.IsNullOrEmpty(surgeryTypePatch.Description))
        {
            existingSurgeryType.Description = surgeryTypePatch.Description;
        }
        await _context.SaveChangesAsync();
        return existingSurgeryType;
    }


    // DELETE
    public async Task<Domain.SurgeryTypes.SurgeryType?> DeleteAsync(int id)
    {
        var surgeryType = await _context.SurgeryTypes.FirstOrDefaultAsync(x => x.SurgeryTypeId == id);

        if (surgeryType == null)
        {
            return null;
        }

        _context.SurgeryTypes.Remove(surgeryType);
        await _context.SaveChangesAsync();
        return surgeryType;
    }

    public async Task<bool> SurgeryTypeICExists(string internalCode)
    {
        if (string.IsNullOrWhiteSpace(internalCode))
        {
            throw new ArgumentException("Internal code cannot be null or empty.", nameof(internalCode));
        }

        return await _context.SurgeryTypes.AnyAsync(x => x.InternalCode == internalCode);
    }

}