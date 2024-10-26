namespace WebServer.Domain.OperationRequests;

public static class OperationRequestMapper
{

    // For GET
    // Data that you will return from GET...
    /* public static OperationRequestSearchDTO ToOperationRequestSearchDto(this OperationRequest operationRequestModel)
    {
        return new OperationRequestSearchDTO
        {
            StaffId = operationRequestModel.OperationTypeId,
            LicenseNumberId = operationRequestModel.LicenseNumberId,
            FirstName = operationRequestModel.FirstName,
            LastName = operationRequestModel.LastName,
            FullName = operationRequestModel.FullName,
            Email = operationRequestModel.Email,
            PhoneNumber = operationRequestModel.PhoneNumber,
            Specializations = operationRequestModel.Specializations.Select(s => s.ToSpecializationDto()).ToList(),
            AvailabilitySlots = operationRequestModel.AvailabilitySlots.Select(a => a.ToAvailabilitySlotDto()).ToList()
        };
    } */

    public static OperationRequestDTO MapToOperationRequestDTO(OperationRequest operationRequest)
    {
        return new OperationRequestDTO
        {
            Id = operationRequest.Id,
            PatientId = operationRequest.PatientId,
            DoctorId = operationRequest.DoctorId,
            OperationTypeId = operationRequest.OperationTypeId,
            DeadLineDate = operationRequest.DeadLineDate,
            Priority = operationRequest.Priority,
            Status = operationRequest.Status
        };
    }
    
    public static OperationRequest MapToOperationRequest(OperationRequestDTO operationRequestDTO)
    {
        return new OperationRequest
        {
            Id = operationRequestDTO.Id,
            PatientId = operationRequestDTO.PatientId,
            DoctorId = operationRequestDTO.DoctorId,
            OperationTypeId = operationRequestDTO.OperationTypeId,
            DeadLineDate = operationRequestDTO.DeadLineDate,
            Priority = operationRequestDTO.Priority,
            Status = operationRequestDTO.Status
        };
    }

}