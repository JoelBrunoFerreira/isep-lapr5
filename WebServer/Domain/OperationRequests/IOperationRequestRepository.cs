namespace WebServer.Domain.OperationRequests;

using System.Collections.Generic;
using System.Threading.Tasks;
using WebServer.Domain.OperationRequests;

public interface IOperationRequestRepository
{
    Task<List<OperationRequest>> GetAllOperationRequestsAsync();
    Task<OperationRequest> GetOperationRequestByIdAsync(int id);
    Task AddOperationRequestAsync(OperationRequest operationRequest);
    Task UpdateOperationRequestAsync(int id,OperationRequest operationRequest);
    Task DeleteOperationRequestAsync(int id);

    Task<List<OperationRequest>> SearchOperationRequestAsync(string patientId, int operationTypeId, PriorityLevel priority, OperationRequestStatus status);

}