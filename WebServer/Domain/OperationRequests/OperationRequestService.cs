
using WebServer.Domain.OperationRequests.DTO;
using WebServer.Domain.Patients;

namespace WebServer.Domain.OperationRequests;

public class OperationRequestService : IOperationRequestService
{
    private readonly IOperationRequestRepository _operationRequestRepository;


    public OperationRequestService(IOperationRequestRepository operationRequestRepository)
    {
        _operationRequestRepository = operationRequestRepository;
    }

    public async Task<List<OperationRequestDTO>> GetAllOperationRequestsAsync()
    {
         var operationRequests = await _operationRequestRepository.GetAllOperationRequestsAsync();
        var operationRequestDTOs = operationRequests.Select(OperationRequestMapper.MapToOperationRequestDTO).ToList();
        return operationRequestDTOs;
    }

    public async Task<OperationRequestDTO> GetOperationRequestByIdAsync(int id)
    {
        var operationRequest = await _operationRequestRepository.GetOperationRequestByIdAsync(id);
        var operationRequestDTO = OperationRequestMapper.MapToOperationRequestDTO(operationRequest);
        return operationRequestDTO;
    }

    public async Task AddOperationRequestAsync(OperationRequestDTO operationRequestDTO)
    {
        var operationRequest = OperationRequestMapper.MapToOperationRequest(operationRequestDTO);
        await _operationRequestRepository.AddOperationRequestAsync(operationRequest);

        operationRequestDTO.Id = operationRequest.Id;
    }

    public async Task UpdateOperationRequestAsync(int id, PatchOperationRequestDTO operationRequestDTO)
    {   
        await _operationRequestRepository.UpdateOperationRequestAsync(id, operationRequestDTO);
    }

    public async Task DeleteOperationRequestAsync(int id)
    {
        await _operationRequestRepository.DeleteOperationRequestAsync(id);
    }

    public async Task<List<OperationRequestDTO>> SearchOperationRequests(string? patientId, int? operationTypeId, PriorityLevel? priority, OperationRequestStatus? status)
    {
  

        if (string.IsNullOrWhiteSpace(patientId) &&
                operationTypeId == null &&
                priority == null && status == null)
        {
            var allOperationRequests = await _operationRequestRepository.GetAllOperationRequestsAsync();
            return allOperationRequests.Select(OperationRequestMapper.MapToOperationRequestDTO).ToList();
        }
        var filteredOperationRequest = await _operationRequestRepository.SearchOperationRequestAsync(patientId, operationTypeId, priority, status);
        return filteredOperationRequest.Select(OperationRequestMapper.MapToOperationRequestDTO).ToList();
    }



    /* public Task<List<OperationRequestSearchDTO>> SearchOperationRequests(int operationRequestId, int patientId, int staffId, int operationTypeId, DateTime deadLineDate, PriorityLevel priority)
    {
        // Ensure at least one search criterion is provided
        if (string.IsNullOrWhiteSpace(licenceNumber) &&
            string.IsNullOrWhiteSpace(firstName) &&
            string.IsNullOrWhiteSpace(lastName) &&
            string.IsNullOrWhiteSpace(fullName) &&
            string.IsNullOrWhiteSpace(email) &&
            string.IsNullOrWhiteSpace(phoneNumber) &&
            (patientId <= 0)&&
            (staffId <= 0)&&
            (operationRequestId <= 0)&&
            (operationTypeId <= 0));
        {
            var allOperationRequests = await _operationRequestRepository.GetAllOperationRequestsAsync();
            return allOperationRequests.Select(OperationRequestMapper.ToStaffDto).ToList();
        }

        // Call repository method to search for staff based on the provided criteria
        var filteredOperationRequest = await _staffRepository.SearchStaffAsync(staffID, licenceNumber, firstName, lastName, fullName, email, phoneNumber);
        return filteredOperationRequest.Select(StaffMapper.ToStaffDto).ToList();
    } */
}
