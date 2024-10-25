using System.Collections.Generic;

namespace WebServer.Domain.OperationTypes;

public interface IOperationTypeService
{
    IEnumerable<OperationTypeDTO> GetAllOperationTypes();
    OperationTypeDTO GetOperationTypeById(int id);
    OperationTypeDTO AddOperationType(OperationTypeDTO operationTypeDTO);
    bool UpdateOperationType(OperationTypeDTO operationTypeDTO);
    bool DeleteOperationType(int id);
    Task<OperationTypeDTO?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto);
}
