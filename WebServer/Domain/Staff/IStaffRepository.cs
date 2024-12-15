namespace WebServer.Domain.Staff;
public interface IStaffRepository
{
    // GET
    Task<List<Staff>> GetAllAsync();
    
    // GET by id
    Task<Staff?> GetByIdAsync(int id);
    
    // POST
    Task<Staff> CreateAsync(Staff staffModel);
    
    // PUT
    Task<Staff?> UpdateAsync(int id, UpdateStaffRequestDto staffDto);
    
    // PATCH
    Task<Staff?> PatchAsync(string email, PatchStaffRequestDto staffDto);
    
    // Delete
    Task<Staff?> DeleteAsync(string email);
    
    // Check if id exists
    Task<bool> StaffExists(int id);
    // GET by filters
    Task<List<Staff>> SearchStaffAsync(int staffID, string licenceNumber, string firstName, string lastName, string fullName, string email, string phoneNumber);
}