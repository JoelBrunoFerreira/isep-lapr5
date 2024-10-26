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

        public async Task<List<OperationTypeDTO>> GetAllOperationTypes()
        {
            var operationTypes = await _repository.GetAllOperationTypes();
            return operationTypes.Select(OperationTypeMapper.MapToDTO).ToList();
        }

        public async Task<OperationTypeDTO> GetOperationTypeById(int id)
        {
            var operationType = await _repository.GetOperationTypeById(id);
            return OperationTypeMapper.MapToDTO(operationType);
        }

        public async Task<OperationTypeDTO> AddOperationType(OperationTypeDTO operationTypeDTO)
        {
            var operationType = OperationTypeMapper.MapToOperationType(operationTypeDTO);
            await _repository.AddOperationType(operationType);
            return OperationTypeMapper.MapToDTO(operationType);
        }

        public async Task<bool> UpdateOperationType(OperationTypeDTO operationTypeDTO)
        {
            var operationType = OperationTypeMapper.MapToOperationType(operationTypeDTO);
            return await _repository.UpdateOperationTypeAsync(operationType);
        }

        public async Task<bool> DeleteOperationType(int id)
        {
            return await _repository.DeleteOperationType(id);
        }
    }
}
