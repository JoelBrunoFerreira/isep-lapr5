namespace WebServer.Domain.Staff;

public interface IStaffService
{
    // GET
    Task<List<StaffDto>> GetAllAsync();
    
    // GET by id
    Task<StaffDto?> GetByIdAsync(int id);
    
    // POST
    Task<StaffDto> CreateAsync(CreateStaffRequestDto StaffDto);
    
    // PUT
    Task<StaffDto?> UpdateAsync(int id, UpdateStaffRequestDto StaffDto);
    
    // PATCH
    Task<StaffDto?> PatchAsync(int id, PatchStaffRequestDto StaffDto);
    // DELETE
    Task<bool> DeleteAsync(int id);
}