namespace WebServer.Domain.OperationRequests;

using WebServer.Domain.OperationRequests.DTO;

public interface IOperationRequestService
{
    Task<List<OperationRequestDTO>> GetAllOperationRequestsAsync();
    Task<OperationRequestDTO> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequestDTO operationRequestDTO);
    Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDto);
    Task DeleteOperationRequestAsync(int id);
}