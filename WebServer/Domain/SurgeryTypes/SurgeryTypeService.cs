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
        var surgeryType = dto.ToSurgeryTypeFromDTO();
        var createdSurgeryType = await _surgeryTypeRepository.CreateAsync(surgeryType);
        return createdSurgeryType.ToSurgeryTypeDTO();
    }

    // DELETE
    // -------------------------------------------------------------
    public async Task<bool> DeleteAsync(int id)
    {
        var deletedSurgeryType = await _surgeryTypeRepository.DeleteAsync(id);
        return deletedSurgeryType != null;
    }

}