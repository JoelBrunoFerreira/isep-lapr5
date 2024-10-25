using System.Collections.Generic;
using System.Linq;
namespace WebServer.Domain.OperationTypes

{
    public class OperationTypeService : IOperationTypeService
    {
        private readonly IOperationTypeRepository _repository;

        public OperationTypeService(IOperationTypeRepository repository)
        {
            _repository = repository;
        }

        public IEnumerable<OperationTypeDTO> GetAllOperationTypes()
        {
            var operationTypes = _repository.GetAllOperationTypes();
            return operationTypes.Select(OperationTypeMapper.MapToOperationTypeDTO);
        }

        public OperationTypeDTO GetOperationTypeById(int id)
        {
            var operationType = _repository.GetOperationTypeById(id);
            return OperationTypeMapper.MapToOperationTypeDTO(operationType);
        }

        public OperationTypeDTO AddOperationType(OperationTypeDTO operationTypeDTO)
        {
            var operationType = OperationTypeMapper.MapToOperationType(operationTypeDTO);
            _repository.AddOperationType(operationType);
            return OperationTypeMapper.MapToOperationTypeDTO(operationType);
        }

        public bool UpdateOperationType(OperationTypeDTO operationTypeDTO)
        {
            var operationType = OperationTypeMapper.MapToOperationType(operationTypeDTO);
            return _repository.UpdateOperationTypeAsync(operationType);
        }

        public bool DeleteOperationType(int id)
        {
            return _repository.DeleteOperationType(id);
        }

        public async Task<OperationTypeDTO?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto){
            var updatedOperationType = await _repository.PatchDeactivateAsync(id, operationTypeDto);
            if(updatedOperationType == null){
                return null;
            }
            return OperationTypeMapper.MapToOperationTypeDTO(updatedOperationType);
        }
    }
}