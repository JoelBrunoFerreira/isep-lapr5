import axios from 'axios';
import MedicalConditionMapper from '../dtos/MedicalConditionMapper';
class MedicalConditionService {
    constructor(apiBaseUrl) {
        this.url = `${apiBaseUrl}/medicalCondition`;
    }
    async getAll() {
        const response = await axios.get(`${this.url}`);
        return response.data;
    }

    async create(model) {
        const dto = MedicalConditionMapper.toDTO(model);
        const response = await axios.post(`${this.url}`, dto);
        return MedicalConditionMapper.toModel(response.data);
    }

    async update(id, model) {
        const dto = MedicalConditionMapper.toDTO(model);
        const response = await axios.patch(`${this.url}/${id}`, dto);
        return MedicalConditionMapper.toModel(response.data);
    }
    async delete(id) {
        await axios.delete(`${this.url}/${id}`);
    }
}

export default MedicalConditionService;
