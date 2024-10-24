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
    public async Task<List<Staff>> GetAllAsync()
    {
        var staffs = await _context.Staffs
            .Include(staff => staff.Specializations)  
            .Include(staff => staff.AvailabilitySlots)
            .ToListAsync();

        return staffs;
    }

    // GET by id
    public async Task<Staff?> GetByIdAsync(int id)
    {
        var staff = await _context.Staffs
            .Include(staff => staff.Specializations)  
            .Include(staff => staff.AvailabilitySlots)
            .FirstOrDefaultAsync(staff => staff.StaffId == id);

        return staff;
    }
    
    // POST
    public async Task<Staff> CreateAsync(Staff staffModel)
    {
        await _context.Staffs.AddAsync(staffModel);
        await _context.SaveChangesAsync();
        return staffModel;
    }

    // PUT
    public async Task<Staff?> UpdateAsync(int id, UpdateStaffRequestDto staffDto)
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
    public async Task<Staff?> PatchAsync(int id, PatchStaffRequestDto patchDto)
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
    public async Task<Staff?> DeleteAsync(int id)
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
    
    // Check if staff exists
    public Task<bool> StaffExists(int id)
    {
        return _context.Staffs.AnyAsync(i => i.StaffId == id);
    }
}