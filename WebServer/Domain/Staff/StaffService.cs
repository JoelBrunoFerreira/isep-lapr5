namespace WebServer.Domain.Staff;

public class StaffService : IStaffService
{
    private readonly IStaffRepository _staffRepository;

    // Constructor
    // ---------------------------------------------------------
    public StaffService(IStaffRepository staffRepository)
    {
        _staffRepository = staffRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<StaffDto>> GetAllAsync()
    {
        var staffs = await _staffRepository.GetAllAsync();
        return staffs.Select(s => s.ToStaffDto()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<StaffDto?> GetByIdAsync(int id)
    {
        var staff = await _staffRepository.GetByIdAsync(id);
        return staff?.ToStaffDto();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<StaffDto> CreateAsync(CreateStaffRequestDto staffDto)
    {
        var staffModel = staffDto.ToStaffFromCreateDto();
        var createdStaff = await _staffRepository.CreateAsync(staffModel);
        return createdStaff.ToStaffDto();
    }

    // PUT
    // ---------------------------------------------------------------
    public async Task<StaffDto?> UpdateAsync(int id, UpdateStaffRequestDto updateDto)
    {
        var updatedStaff = await _staffRepository.UpdateAsync(id, updateDto);
        return updatedStaff?.ToStaffDto();
    }

    // PATCH
    // ---------------------------------------------------------------
    public async Task<StaffDto?> PatchAsync(string email, PatchStaffRequestDto patchDto)
    {
        var updatedStaff = await _staffRepository.PatchAsync(email, patchDto);
        return updatedStaff?.ToStaffDto();
    }

    // DELETE
    public async Task<bool> DeleteAsync(string email)
    {
        var deletedStaff = await _staffRepository.DeleteAsync(email);
        return deletedStaff != null;
    }

    public async Task<List<StaffDto>> SearchStaff(int staffID, string licenceNumber, string firstName, string lastName, string fullName, string email, string phoneNumber)
    {
        // Ensure at least one search criterion is provided
        if (string.IsNullOrWhiteSpace(licenceNumber) &&
            string.IsNullOrWhiteSpace(firstName) &&
            string.IsNullOrWhiteSpace(lastName) &&
            string.IsNullOrWhiteSpace(fullName) &&
            string.IsNullOrWhiteSpace(email) &&
            string.IsNullOrWhiteSpace(phoneNumber) &&
            (staffID <= 0))
        {
            var allStaff = await _staffRepository.GetAllAsync();
            return allStaff.Select(StaffMapper.ToStaffDto).ToList();
        }

        // Call repository method to search for staff based on the provided criteria
        var filteredStaff = await _staffRepository.SearchStaffAsync(staffID, licenceNumber, firstName, lastName, fullName, email, phoneNumber);
        return filteredStaff.Select(StaffMapper.ToStaffDto).ToList();
    }

}