using WebServer.Domain.OperationTypes.interfaces;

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

        public async Task<OperationTypeDTO?> PatchDeactivateAsync(int id, DeactivateOperationTypeDto operationTypeDto)
        {
            var updatedOperationType = await _repository.PatchDeactivateAsync(id, operationTypeDto);
            if (updatedOperationType == null)
            {
                return null;
            }
            return OperationTypeMapper.MapToDTO(updatedOperationType);
        }

        public Task<int> GetOperationTypeIdByOperationTypeNameAsync(string operationTypeName)
        {
            return _repository.GetOperationTypeIdByOperationTypeNameAsync(operationTypeName);
        }

        public async Task<List<OperationTypeDTO>> SearchOperationTypes(string? name, bool? active)
        {
            if (string.IsNullOrWhiteSpace(name) &&
                !active.HasValue)
            {
                var allOperationRequests = await _repository.GetAllOperationTypes();
                return allOperationRequests.Select(OperationTypeMapper.MapToDTO).ToList();
            }
            
            var operationTypes = await _repository.SearchOperationTypeAsync(name, active);
            return operationTypes.Select(OperationTypeMapper.MapToDTO).ToList();
        }
    }
}
