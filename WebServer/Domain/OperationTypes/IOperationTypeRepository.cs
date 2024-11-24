

namespace WebServer.Domain.OperationTypes;

    public interface IOperationTypeRepository
    {
        Task<List<OperationType>> GetAllOperationTypes();
        Task<OperationType> GetOperationTypeById(int id);
        Task<OperationType> AddOperationType(OperationType operationType);
        Task<bool> UpdateOperationTypeAsync(int id, PatchOperationTypeDTO patchOperationTypeDTO);
        Task<bool> DeleteOperationType(int id);
        Task<OperationType?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto);
        Task<bool> OperationTypeExistsByNameAsync(string name);
        Task<OperationType> GetOperationTypeByName(string name);
        Task<int> GetOperationTypeIdByOperationTypeNameAsync(string operationTypeName);
        Task<List<OperationType>> SearchOperationTypeAsync(string? name, bool? active);
    }

