using Microsoft.EntityFrameworkCore;
using WebServer.Domain.Staff;

namespace WebServer.Infrastructure.Staff;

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
    public async Task<Domain.Staff.Staff> CreateAsync(Domain.Staff.Staff StaffModel)
    {
        await _context.Staffs.AddAsync(StaffModel);
        await _context.SaveChangesAsync();
        return StaffModel;
    }

    // PUT
    public async Task<Domain.Staff.Staff?> UpdateAsync(int id, UpdateStaffRequestDto StaffDto)
    {
        var existingStaff = await _context.Staffs.FirstOrDefaultAsync(x => x.StaffId == id);
        
        if (existingStaff == null)
        {
            return null;
        }
        
        existingStaff.LicenseNumberId = StaffDto.LicenseNumberId;
        existingStaff.FirstName = StaffDto.FirstName;
        existingStaff.LastName = StaffDto.LastName;
        existingStaff.FullName = StaffDto.FullName;
        existingStaff.Specialization = StaffDto.Specialization;
        existingStaff.Email = StaffDto.Email;
        existingStaff.PhoneNumber = StaffDto.PhoneNumber;
        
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
    
        if (!string.IsNullOrEmpty(patchDto.PhoneNumber.ToString()))
        {
            existingStaff.PhoneNumber = patchDto.PhoneNumber.Value;
        }

     if (!string.IsNullOrEmpty(patchDto.Specialization.ToString()))
        {
            existingStaff.Specialization = patchDto.Specialization;
        }

    if (!string.IsNullOrEmpty(patchDto.AvailabilitySlots.ToString()))
            {
                existingStaff.AvailabilitySlots = patchDto.AvailabilitySlots;
            }

        await _context.SaveChangesAsync();
        return existingStaff;
    }

    // DELETE
    public async Task<Domain.Staff.Staff?> DeleteAsync(int id)
    {
        var StaffModel = await _context.Staffs.FirstOrDefaultAsync(x => x.StaffId == id);
        
        if (StaffModel == null)
        {
            return null;
        }
        
        _context.Staffs.Remove(StaffModel);
        await _context.SaveChangesAsync();
        return StaffModel;
    }
}