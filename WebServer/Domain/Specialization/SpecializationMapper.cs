namespace WebServer.Domain.Specialization;

public static class SpecializationMapper
{
    public static SpecializationDto ToSpecializationDto(this Specialization specializationModel)
    {
        return new SpecializationDto
        {
            Id = specializationModel.Id,
            SpecializationTypes = specializationModel.SpecializationTypes,
            StaffId = specializationModel.StaffId
        };
    }

    public static Specialization ToSpecializationFromCreateDto(this CreateSpecializationRequestDto specializationDto, int staffId)
    {
        return new Specialization
        {
            SpecializationTypes = specializationDto.SpecializationTypes,
            StaffId = staffId
        };
    }
}