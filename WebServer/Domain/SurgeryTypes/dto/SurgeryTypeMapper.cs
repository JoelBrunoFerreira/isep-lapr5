namespace WebServer.Domain.SurgeryTypes;

public static class SurgeryTypeMapper
{
    // For GET
    public static SurgeryTypeDTO ToSurgeryTypeDTO(this SurgeryType surgeryType)
    {  
        return new SurgeryTypeDTO
        {
            SurgeryTypeId = surgeryType.SurgeryTypeId,
            InternalCode = surgeryType.InternalCode,
            Designation = surgeryType.Designation,
            Description = surgeryType.Description
        };
    }
    
    // For POST
    public static SurgeryType ToSurgeryTypeFromDTO(this SurgeryTypeDTO dto)
    {
        return new SurgeryType
        {
            InternalCode = dto.InternalCode,
            Designation = dto.Designation,
            Description = dto.Description

        };
    }
    
}