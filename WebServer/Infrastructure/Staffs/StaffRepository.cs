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
    public async Task<Staff?> PatchAsync(string email, PatchStaffRequestDto patchDto)
    {
        var existingStaff = await _context.Staffs.FirstOrDefaultAsync(x => x.Email == email);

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

        if (!string.IsNullOrEmpty(patchDto.FirstName)){
            existingStaff.FirstName = patchDto.FirstName;
        }

        if (!string.IsNullOrEmpty(patchDto.LastName)){
            existingStaff.LastName = patchDto.LastName;
        }
        if (!string.IsNullOrEmpty(patchDto.FullName)){
            existingStaff.FullName = patchDto.FullName;
        }
        if (!string.IsNullOrEmpty(patchDto.LicenseNumberId)){
            existingStaff.LicenseNumberId = patchDto.LicenseNumberId;
        }
        existingStaff.IsActive = patchDto.IsActive;
       

        await _context.SaveChangesAsync();
        return existingStaff;
    }

    // DELETE
    public async Task<Staff?> DeleteAsync(string email)
    {
        var staffModel = await _context.Staffs.FirstOrDefaultAsync(x => x.Email == email);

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
    // SEARCH by filters
    async Task<List<Staff>> IStaffRepository.SearchStaffAsync(int staffID, string licenceNumber, string firstName, string lastName, string fullName, string email, string phoneNumber)
    {
        var query = _context.Staffs.AsQueryable();

        // Apply filters based on the search criteria
        if (staffID != 0)
        {
            query = query.Where(s => s.StaffId == staffID);
        }

        if (!string.IsNullOrWhiteSpace(licenceNumber))
        {
            query = query.Where(s => s.LicenseNumberId.Contains(licenceNumber));
        }
        if (!string.IsNullOrWhiteSpace(firstName))
        {
            query = query.Where(s => s.FirstName.Contains(firstName));
        }
        if (!string.IsNullOrWhiteSpace(lastName))
        {
            query = query.Where(s => s.LastName.Contains(lastName));
        }
        if (!string.IsNullOrWhiteSpace(fullName)){
            query = query.Where(s => s.FullName.Contains(fullName));
        }

        if (!string.IsNullOrWhiteSpace(email))
        {
            query = query.Where(s => s.Email.Contains(email));
        }

        if (!string.IsNullOrWhiteSpace(phoneNumber))
        {
            query = query.Where(p => p.PhoneNumber.Contains(phoneNumber));
        }

        // Execute the query and map results to StaffDto
         return await query.ToListAsync();
    }

    public Task<List<Staff>> SearchStaffAsync(int staffID, string licenceNumber, string firstName, string lastName, string fullName, string email, string phoneNumber)
    {
        throw new NotImplementedException();
    }
}