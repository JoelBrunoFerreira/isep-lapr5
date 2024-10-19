namespace WebServer.Domain.Staff;
public interface IStaffRepository
{
    // GET
    Task<List<Staff>> GetAllAsync();
    
    // GET by id
    Task<Staff?> GetByIdAsync(int id);
    
    // POST
    Task<Staff> CreateAsync(Staff StaffModel);
    
    // PUT
    Task<Staff?> UpdateAsync(int id, UpdateStaffRequestDto StaffDto);
    
    // PATCH
    Task<Staff?> PatchAsync(int id, PatchStaffRequestDto StaffDto);
    
    // Delete
    Task<Staff?> DeleteAsync(int id);
}