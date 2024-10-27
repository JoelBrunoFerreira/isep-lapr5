namespace WebServer.Domain.OperationTypes.interfaces
{
    public interface IOperationTypeRepository
    {
        Task<List<OperationType>> GetAllOperationTypes();
        Task<OperationType> GetOperationTypeById(int id);
        Task<bool> AddOperationType(OperationType operationType);
        Task<bool> UpdateOperationTypeAsync(OperationType operationType);
        Task<bool> DeleteOperationType(int id);
        //PATCH - to deactivate
        Task<OperationType?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto);
        Task<int> GetOperationTypeIdByOperationTypeNameAsync(string operationTypeName);
        Task<List<OperationType>> SearchOperationTypeAsync(string? name, bool? active);

    }
}
