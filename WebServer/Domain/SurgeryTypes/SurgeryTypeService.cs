using System.Collections.Generic;
using System.Threading.Tasks;
using System.Linq;
using WebServer.Infrastructure.SurgeryTypes;
using WebServer.Domain.Users;
using WebServer.Controllers;

namespace WebServer.Domain.SurgeryTypes;

public class SurgeryTypeService : ISurgeryTypeService
{
    private readonly ISurgeryTypeRepository _surgeryTypeRepository;

    // Constructor
    // -------------------------------------------------
    public SurgeryTypeService(ISurgeryTypeRepository surgeryTypeRepository)
    {
        _surgeryTypeRepository = surgeryTypeRepository;
    }

    // GET
    // ----------------------------------------------------------
    public async Task<List<SurgeryTypeDTO>> GetAllAsync()
    {
        var types = await _surgeryTypeRepository.GetAllAsync();
        return types.Select(s => s.ToSurgeryTypeDTO()).ToList();
    }

    // GET by id
    // ------------------------------------------------------------
    public async Task<SurgeryTypeDTO?> GetByIdAsync(int id)
    {
        var type = await _surgeryTypeRepository.GetByIdAsync(id);
        return type?.ToSurgeryTypeDTO();
    }

    // POST
    // -------------------------------------------------------------
    public async Task<SurgeryTypeDTO> CreateAsync(SurgeryTypeDTO dto)
    {

        bool unique = !await _surgeryTypeRepository.SurgeryTypeICExists(dto.InternalCode);
        if (unique)
        {
            var surgeryType = dto.ToSurgeryTypeFromDTO();
            //Confirm if InternalCode is unique:
            var createdSurgeryType = await _surgeryTypeRepository.CreateAsync(surgeryType);
            return createdSurgeryType.ToSurgeryTypeDTO();
        }
        throw new ArgumentException("Internal Code must be unique.");
    }

    //PATCH
    public async Task<SurgeryTypeDTO?> PatchAsync(int id, SurgeryTypeDTO dto)
    {
        if (dto == null)
        {
            throw new ArgumentNullException(nameof(dto), "Patch data cannot be null.");
        }

        // Retrieve the existing patient before applying patches
        var patch = new SurgeryType
        {
            InternalCode = dto.InternalCode,
            Designation = dto.Designation,
            Description = dto.Description
        };
        // Apply patches
        var patchedSurgeryType = await _surgeryTypeRepository.PatchAsync(id, patch);

        if (patchedSurgeryType == null)
        {
            throw new KeyNotFoundException($"Surgery Type with ID '{id}' not found.");
        }
        return patchedSurgeryType.ToSurgeryTypeDTO();
    }

    // DELETE
    // -------------------------------------------------------------
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedSurgeryType = await _surgeryTypeRepository.DeleteAsync(id);
        return deletedSurgeryType != null;
    }

}