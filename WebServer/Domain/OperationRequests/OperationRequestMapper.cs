namespace WebServer.Domain.OperationRequests;

public static class OperationRequestMapper
{
    public static OperationRequestDTO MapToOperationRequestDTO(OperationRequest operationRequest)
    {
        return new OperationRequestDTO
        {
            PatientId = operationRequest.PatientId,
            DoctorId = operationRequest.DoctorId,
            OperationTypeId = operationRequest.OperationTypeId,
            DeadLineDate = operationRequest.DeadLineDate,
            Priority = operationRequest.Priority
        };
    }
    
    public static OperationRequest MapToOperationRequest(OperationRequestDTO operationRequestDTO)
    {
        return new OperationRequest
        {
            PatientId = operationRequestDTO.PatientId,
            DoctorId = operationRequestDTO.DoctorId,
            OperationTypeId = operationRequestDTO.OperationTypeId,
            DeadLineDate = operationRequestDTO.DeadLineDate,
            Priority = operationRequestDTO.Priority
        };
    }
}