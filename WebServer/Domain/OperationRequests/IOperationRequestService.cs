namespace WebServer.Domain.OperationRequests;

public interface IOperationRequestService
{
    Task<List<OperationRequest>> GetAllOperationRequestsAsync();
    Task<OperationRequest> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequestDTO operationRequestDto);
    Task UpdateOperationRequestAsync(int id, OperationRequestDTO operationRequest);
    Task DeleteOperationRequestAsync(int id);
}