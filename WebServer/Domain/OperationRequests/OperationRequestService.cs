namespace WebServer.Domain.OperationRequests;

public class OperationRequestService : IOperationRequestService
{
    private readonly IOperationRequestRepository _operationRequestRepository;

    public OperationRequestService(IOperationRequestRepository operationRequestRepository)
    {
        _operationRequestRepository = operationRequestRepository;
    }

    public async Task<List<OperationRequest>> GetAllOperationRequestsAsync()
    {
        return await _operationRequestRepository.GetAllOperationRequestsAsync();
    }

    public async Task<OperationRequest> GetOperationRequestByIdAsync(int id)
    {
        return await _operationRequestRepository.GetOperationRequestByIdAsync(id);
    }

       public async Task AddOperationRequestAsync(OperationRequestDTO operationRequestDTO)
    {
        var operationRequest = OperationRequestMapper.MapToOperationRequest(operationRequestDTO);
        await _operationRequestRepository.AddOperationRequestAsync(operationRequest);
        
        operationRequestDTO.Id = operationRequest.Id;
    }

    public async Task UpdateOperationRequestAsync(int id, OperationRequestDTO operationRequestDTO)
    {   
    var operationRequest = OperationRequestMapper.MapToOperationRequest(operationRequestDTO);
        await _operationRequestRepository.UpdateOperationRequestAsync(id, operationRequest);
    }

    public async Task DeleteOperationRequestAsync(int id)
    {
        await _operationRequestRepository.DeleteOperationRequestAsync(id);
    }

}