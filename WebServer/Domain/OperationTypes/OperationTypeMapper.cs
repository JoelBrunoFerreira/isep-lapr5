using System.Linq;
using System.Collections.Generic;
using WebServer.Domain.OperationTypes;
using System.Linq.Expressions;
using WebServer.Domain.OperationTypes.SurgeryPhases;

namespace WebServer.Domain.OperationTypes

{
    public static class OperationTypeMapper
    {
        // Maps OperationType to OperationTypeDTO
        public static OperationTypeDTO MapToDTO(OperationType operationType)
        {
            return new OperationTypeDTO
            {
                Id = operationType.Id,
                Name = operationType.Name,
                AnaesthesiaPreparationDuration = operationType.AnaesthesiaPreparationDuration,
                SurgeryProcessDuration = operationType.SurgeryProcessDuration,
                CleaningDuration = operationType.CleaningDuration,
                RequiredStaff = operationType.RequiredStaff.StaffRequirements.Select(staffRequirement => new StaffRequirementDTO
                {
                    Role = staffRequirement.Role,
                    Quantity = staffRequirement.Quantity,
                    RequiredPhases = staffRequirement.RequiredPhases
                }).ToList(),
                IsActive = operationType.IsActive
            };
        }      
        

        // Maps OperationTypeDTO to OperationType
        public static OperationType MapToOperationType(OperationTypeDTO operationTypeDTO)
        {
            var requiredStaff = new RequiredStaff
            {
                StaffRequirements = operationTypeDTO.RequiredStaff.Select(staffRequirementDto => new StaffRequirement(staffRequirementDto.Role, staffRequirementDto.Quantity, staffRequirementDto.RequiredPhases)).ToList()
            };

            return new OperationType
            {
                Name = operationTypeDTO.Name,
                RequiredStaff = requiredStaff,
                IsActive = operationTypeDTO.IsActive,
                AnaesthesiaPreparationDuration = operationTypeDTO.AnaesthesiaPreparationDuration,
                SurgeryProcessDuration = operationTypeDTO.SurgeryProcessDuration,
                CleaningDuration = operationTypeDTO.CleaningDuration
            };
        }
    }
}
