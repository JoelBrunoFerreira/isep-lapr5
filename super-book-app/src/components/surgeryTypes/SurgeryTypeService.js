import { SurgeryTypeRepository } from './SurgeryTypeRepository.js';
import { SurgeryTypeDTO } from './SurgeryTypeDTO.js';


/**
 * Service gets direct info from http driver and passes to a DTO
 * DTO -> mapper -> Model
 * Model -> ViewModel -> View
 * Model -> View
 */
export class SurgeryTypeService {
    static async fetchSurgeryTypes() {
        const data = await SurgeryTypeRepository.getAll();
        return data.map(item => new SurgeryTypeDTO(item));
    }

    static async addSurgeryType(surgeryType) {
        return await SurgeryTypeRepository.create(surgeryType);
    }

    static async editSurgeryType(id, updatedData) {
        return await SurgeryTypeRepository.update(id, updatedData);
    }

    static async deleteSurgeryType(id) {
        return await SurgeryTypeRepository.delete(id);
    }

    static preparePatchData(originalData, updatedData) {
        const patchData = {};
        for (const key in updatedData) {
            if (originalData[key] !== updatedData[key]) {
                patchData[key] = updatedData[key];
            }
        }
        return patchData;
    }
}