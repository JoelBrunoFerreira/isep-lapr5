namespace WebServer.Domain.Staff;

public interface IStaffService
{
    // GET
    Task<List<StaffDto>> GetAllAsync();
    
    // GET by id
    Task<StaffDto?> GetByIdAsync(int id);
    
    // POST
    Task<StaffDto> CreateAsync(CreateStaffRequestDto staffDto);
    
    // PUT
    Task<StaffDto?> UpdateAsync(int id, UpdateStaffRequestDto staffDto);
    
    // PATCH
    Task<StaffDto?> PatchAsync(int id, PatchStaffRequestDto staffDto);
    // DELETE
    Task<bool> DeleteAsync(int id);
}