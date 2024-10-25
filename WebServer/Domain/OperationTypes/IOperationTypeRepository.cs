using System.Collections.Generic;

namespace WebServer.Domain.OperationTypes
{
    public interface IOperationTypeRepository
    {
        IEnumerable<OperationType> GetAllOperationTypes();
        OperationType GetOperationTypeById(int id);
        bool AddOperationType(OperationType operationType);
        bool UpdateOperationTypeAsync(OperationType operationType);
        bool DeleteOperationType(int id);

        //PATCH - to deactivate
        Task<OperationType?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto);
    }
}
