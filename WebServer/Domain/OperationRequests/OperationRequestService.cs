
using WebServer.Exceptions;
using WebServer.Domain.Patients;
using WebServer.Domain.OperationTypes;
using WebServer.Domain.Staff;
using Microsoft.Extensions.Logging;

namespace WebServer.Domain.OperationRequests;

public class OperationRequestService : IOperationRequestService
{
    private readonly IOperationRequestRepository _operationRequestRepository;
    private readonly IOperationTypeRepository _operationTypeRepository;
    private readonly IPatientRepository _patientRepository;
    private readonly IStaffRepository _staffRepository;
    private readonly ILogger<OperationRequestService> _logger;

    public OperationRequestService(IOperationRequestRepository operationRequestRepository, IOperationTypeRepository operationTypeRepository, IPatientRepository patientRepository, IStaffRepository staffRepository, ILogger<OperationRequestService> logger)
    {
        _operationRequestRepository = operationRequestRepository;
        _operationTypeRepository = operationTypeRepository;
        _patientRepository = patientRepository;
        _staffRepository = staffRepository;
        _logger = logger;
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
         var operationType = await _operationTypeRepository.GetOperationTypeById(operationRequestDTO.OperationTypeId);
    if (operationType == null)
    {
        throw new OperationNotFoundException($"OperationType with ID {operationRequestDTO.OperationTypeId} does not exist.");
    }

    var staffExists = await _staffRepository.GetByIdAsync(operationRequestDTO.DoctorId);
     if (staffExists == null)
        {
            _logger.LogWarning($"Attempted to create operation request with non-existent StaffId: {operationRequestDTO.DoctorId}");
            throw new NotFoundException($"Staff with ID {operationRequestDTO.DoctorId} does not exist.");
        }
    /*
     var patientExists = await _patientRepository.GetPatientByIdAsync(operationRequestDTO.PatientId);
        if (patientExists == null)
        {
            _logger.LogWarning($"Attempted to create operation request with non-existent PatientId: {operationRequestDTO.PatientId}");
            throw new NotFoundException($"Patient with ID {operationRequestDTO.PatientId} does not exist.");
        }
    */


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
        var operationRequest = await _operationRequestRepository.GetOperationRequestByIdAsync(id);
        if (operationRequest.Status == OperationRequestStatus.Planned)
        {
            throw new InvalidOperationException("Cannot delete a planned operation request.");
    }
        await _operationRequestRepository.DeleteOperationRequestAsync(id);
    }

    public async Task<List<OperationRequestDTO>> SearchOperationRequests(string patientName, string operationTypeId, string priority, string status)
    {
        var patientId = _patientRepository.GetPatientIdByNameAsync(patientName);

        if (string.IsNullOrWhiteSpace(patientName) &&
                string.IsNullOrWhiteSpace(operationTypeId) &&
                string.IsNullOrWhiteSpace(priority) &&
                string.IsNullOrWhiteSpace(status))
        {
            var allOperationRequests = await _operationRequestRepository.GetAllOperationRequestsAsync();
            return allOperationRequests.Select(OperationRequestMapper.MapToOperationRequestDTO).ToList();
        }
        int operationTypeIdInt = string.IsNullOrEmpty(operationTypeId) ? 0 : int.Parse(operationTypeId);
         var filteredOperationRequest = await _operationRequestRepository.SearchOperationRequestAsync(patientId.ToString(), operationTypeIdInt, PriorityLevel.High, OperationRequestStatus.Requested);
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
