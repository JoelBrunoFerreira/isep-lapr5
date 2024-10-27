namespace WebServer.Domain.OperationRequests;

using System.Collections.Generic;
using System.Threading.Tasks;
using WebServer.Domain.OperationRequests;
using WebServer.Domain.OperationRequests.DTO;

public interface IOperationRequestRepository
{
    Task<List<OperationRequest>> GetAllOperationRequestsAsync();
    Task<OperationRequest> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequest operationRequest);
    Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDTO);
    Task DeleteOperationRequestAsync(int id);

    Task<List<OperationRequest>> SearchOperationRequestAsync(string? patientId, int? operationTypeId, PriorityLevel? priority, OperationRequestStatus? status);

}