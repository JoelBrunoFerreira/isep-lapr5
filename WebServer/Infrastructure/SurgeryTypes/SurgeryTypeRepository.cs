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

}