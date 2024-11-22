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
    Task<StaffDto?> PatchAsync(string email, PatchStaffRequestDto staffDto);
    // DELETE
    Task<bool> DeleteAsync(string email);
    // SEARCH by filters
    Task<List<StaffDto>> SearchStaff(int staffID, string licenceNumber, string firstName, string lastName, string fullName, string email, string phoneNumber);
}