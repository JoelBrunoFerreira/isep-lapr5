namespace WebServer.Domain.OperationRequests;

using WebServer.Domain.OperationRequests.DTO;

public class OperationRequestService : IOperationRequestService
{
    private readonly IOperationRequestRepository _operationRequestRepository;

    public OperationRequestService(IOperationRequestRepository operationRequestRepository)
    {
        _operationRequestRepository = operationRequestRepository;
    }

    public async Task<List<OperationRequestDTO>> GetAllOperationRequestsAsync()
    {
         var operationRequests = await _operationRequestRepository.GetAllOperationRequestsAsync();
        var operationRequestDTOs = operationRequests.Select(OperationRequestMapper.MapToOperationRequestDTO).ToList();
        return operationRequestDTOs;
    }

    public async Task<OperationRequestDTO> GetOperationRequestByIdAsync(int id)
    {
        var operationRequest = await _operationRequestRepository.GetOperationRequestByIdAsync(id);
        var operationRequestDTO = OperationRequestMapper.MapToOperationRequestDTO(operationRequest);
        return operationRequestDTO;
    }

       public async Task AddOperationRequestAsync(OperationRequestDTO operationRequestDTO)
    {
        var operationRequest = OperationRequestMapper.MapToOperationRequest(operationRequestDTO);
        await _operationRequestRepository.AddOperationRequestAsync(operationRequest);
        
        operationRequestDTO.Id = operationRequest.Id;
    }

    public async Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDTO)
    {   
        await _operationRequestRepository.UpdateOperationRequestAsync(id, operationRequestDTO);
    }

    public async Task DeleteOperationRequestAsync(int id)
    {
        await _operationRequestRepository.DeleteOperationRequestAsync(id);
    }

}