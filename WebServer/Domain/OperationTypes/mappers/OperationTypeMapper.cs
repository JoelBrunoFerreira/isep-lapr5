using System.Linq;
using System.Collections.Generic;
using WebServer.Domain.OperationTypes;
using System.Linq.Expressions;
using WebServer.Domain.Surgeries;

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
                RequiredStaff = operationType.RequiredStaff.StaffRequirements.Select(sr => new StaffRequirementDTO
                {
                    Role = sr.Role,
                    Quantity = sr.Quantity,
                    RequiredPhases = sr.RequiredPhases
                }).ToList(),
                IsActive = operationType.IsActive
            };
        }      
        

        // Maps OperationTypeDTO to OperationType
        public static OperationType MapToOperationType(OperationTypeDTO operationTypeDTO)
        {
            var requiredStaff = new RequiredStaff
{
                StaffRequirements = operationTypeDTO.RequiredStaff.Select(staffDto => new StaffRequirement(staffDto.Role, staffDto.Quantity, staffDto.RequiredPhases)).ToList()
            };

            return new OperationType
            {
                Id = operationTypeDTO.Id,
                Name = operationTypeDTO.Name,
                AnaesthesiaPreparationDuration = operationTypeDTO.AnaesthesiaPreparationDuration,
                SurgeryProcessDuration = operationTypeDTO.SurgeryProcessDuration,
                CleaningDuration = operationTypeDTO.CleaningDuration,
                RequiredStaff = requiredStaff,
                IsActive = operationTypeDTO.IsActive
            };
        }
    }
}
