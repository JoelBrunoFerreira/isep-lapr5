namespace WebServer.Domain.OperationRequests;

public static class OperationRequestMapper
{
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