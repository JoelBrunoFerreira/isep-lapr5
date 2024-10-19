namespace WebServer.Domain.Staff;

public static class StaffMapper
{
    // For GET
    // Data that you will return from GET...
    public static StaffDto ToStaffDto(this Staff StaffModel)
    {
        return new StaffDto
        {
            StaffId = StaffModel.StaffId,
            LicenseNumberId = StaffModel.LicenseNumberId,
            FirstName = StaffModel.FirstName,
            LastName = StaffModel.LastName,
            FullName = StaffModel.FullName,
            Specialization = StaffModel.Specialization,
            Email = StaffModel.Email,
            PhoneNumber = StaffModel.PhoneNumber
        };
    }

    // For POST
    // Data that you will be able to submit from POST....
    public static Staff ToStaffFromCreateDto(this CreateStaffRequestDto StaffDto)
    {
        return new Staff
        {
            LicenseNumberId = StaffDto.LicenseNumberId,
            FirstName = StaffDto.FirstName,
            LastName = StaffDto.LastName,
            FullName = StaffDto.FullName,
            Specialization = StaffDto.Specialization,
            Email = StaffDto.Email,
            PhoneNumber = StaffDto.PhoneNumber
        };
    }
    
}