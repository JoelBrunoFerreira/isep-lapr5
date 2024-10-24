using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Staff;

namespace WebServer.Infrastructure.Staffs;

public class StaffRepository : IStaffRepository
{
    private readonly ApplicationDbContext _context;
    
    // Constructor
    // -------------------------------------
    public StaffRepository(ApplicationDbContext context)
    {
        _context = context;
    }
    
    // Methods
    // ----------------------------------------
    
    // GET
    public async Task<List<Domain.Staff.Staff>> GetAllAsync()
    {
        return await _context.Staffs.ToListAsync();
    }

    // GET by id
    public async Task<Domain.Staff.Staff?> GetByIdAsync(int id)
    {
        return await _context.Staffs.FindAsync(id);
    }

    // POST
    public async Task<Domain.Staff.Staff> CreateAsync(Domain.Staff.Staff staffModel)
    {
        await _context.Staffs.AddAsync(staffModel);
        await _context.SaveChangesAsync();
        return staffModel;
    }

    // PUT
    public async Task<Domain.Staff.Staff?> UpdateAsync(int id, UpdateStaffRequestDto staffDto)
    {
        var existingStaff = await _context.Staffs.FirstOrDefaultAsync(x => x.StaffId == id);
        
        if (existingStaff == null)
        {
            return null;
        }
        
        existingStaff.LicenseNumberId = staffDto.LicenseNumberId;
        existingStaff.FirstName = staffDto.FirstName;
        existingStaff.LastName = staffDto.LastName;
        existingStaff.FullName = staffDto.FullName;
        existingStaff.Email = staffDto.Email;
        existingStaff.PhoneNumber = staffDto.PhoneNumber;
        
        await _context.SaveChangesAsync();
        return existingStaff;
    }
    
    // PATCH
    public async Task<Domain.Staff.Staff?> PatchAsync(int id, PatchStaffRequestDto patchDto)
    {
        var existingStaff = await _context.Staffs.FirstOrDefaultAsync(x => x.StaffId == id);
    
        if (existingStaff == null)
        {
            return null;
        }

        // Will Update only the fields that were sent in the DTO (not null)
        if (!string.IsNullOrEmpty(patchDto.Email))
        {
            existingStaff.Email = patchDto.Email;
        }
    
        if (!string.IsNullOrEmpty(patchDto.PhoneNumber))
        {
            existingStaff.PhoneNumber = patchDto.PhoneNumber;
        }
        
        await _context.SaveChangesAsync();
        return existingStaff;
    }

    // DELETE
    public async Task<Domain.Staff.Staff?> DeleteAsync(int id)
    {
        var staffModel = await _context.Staffs.FirstOrDefaultAsync(x => x.StaffId == id);
        
        if (staffModel == null)
        {
            return null;
        }
        
        _context.Staffs.Remove(staffModel);
        await _context.SaveChangesAsync();
        return staffModel;
    }
}