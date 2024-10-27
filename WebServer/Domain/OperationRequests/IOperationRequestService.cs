namespace WebServer.Domain.OperationRequests;

using WebServer.Domain.OperationRequests.DTO;

public interface IOperationRequestService
{
    Task<List<OperationRequestDTO>> GetAllOperationRequestsAsync();
    Task<OperationRequestDTO> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequestDTO operationRequestDTO);
    Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDto);
    Task DeleteOperationRequestAsync(int id);

   // SEARCH by filters
    Task<List<OperationRequestDTO>> SearchOperationRequests(string? patientId, int? operationTypeId, PriorityLevel? priority, OperationRequestStatus? status);
}