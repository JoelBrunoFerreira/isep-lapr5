import { SurgeryTypeRepository } from './SurgeryTypeRepository.js';
import { SurgeryTypeDTO } from './SurgeryTypeDTO.js';

export class SurgeryTypeService {
    static async fetchSurgeryTypes() {
        const data = await SurgeryTypeRepository.getAll();
        return data.map(item => new SurgeryTypeDTO(item));
    }

    static async addSurgeryType(surgeryType) {
        return await SurgeryTypeRepository.create(surgeryType);
    }

    static async editSurgeryType(id, originalData, updatedData) {
        const patchData = this.preparePatchData(originalData, updatedData);
        if (Object.keys(patchData).length > 0) {
            return await SurgeryTypeRepository.update(id, patchData);
        }
        throw new Error('No changes detected.');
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