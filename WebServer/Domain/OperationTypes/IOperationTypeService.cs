using System.Collections.Generic;

namespace WebServer.Domain.OperationTypes;

public partial interface IOperationTypeService
{
    Task<List<OperationTypeDTO>> GetAllOperationTypes();
    Task<OperationTypeDTO> GetOperationTypeById(int id);
    Task<OperationTypeDTO> AddOperationType(OperationTypeDTO operationTypeDTO);
    Task<bool> UpdateOperationType(int id, PatchOperationTypeDTO patchOperationTypeDTO);
    Task<bool> DeleteOperationType(int id);
    Task<OperationTypeDTO?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto);
    Task<int> GetOperationTypeIdByOperationTypeNameAsync(string operationTypeName);
    Task<List<OperationTypeDTO>> SearchOperationTypes(string? name, bool? active);
    Task<OperationTypeDTO> GetOperationTypeByName(string name);

}
