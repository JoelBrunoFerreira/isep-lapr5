namespace WebServer.Domain.OperationRequests;

public interface IOperationRequestService
{
    Task<List<OperationRequest>> GetAllOperationRequestsAsync();
    Task<OperationRequest> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequestDTO operationRequestDto);
    Task UpdateOperationRequestAsync(int id, OperationRequestDTO operationRequest);
    Task DeleteOperationRequestAsync(int id);

   // SEARCH by filters
    Task<List<OperationRequestSearchDTO>> SearchOperationRequests(string patientId, string operationTypeId, string priority, string status);
}