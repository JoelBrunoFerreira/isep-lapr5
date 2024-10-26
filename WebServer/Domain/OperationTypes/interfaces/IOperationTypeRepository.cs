using System.Collections.Generic;

namespace WebServer.Domain.OperationTypes
{
    public interface IOperationTypeRepository
    {
        Task<List<OperationType>> GetAllOperationTypes();
        Task<OperationType> GetOperationTypeById(int id);
        Task<bool> AddOperationType(OperationType operationType);
        Task<bool> UpdateOperationTypeAsync(OperationType operationType);
        Task<bool> DeleteOperationType(int id);
    }
}
