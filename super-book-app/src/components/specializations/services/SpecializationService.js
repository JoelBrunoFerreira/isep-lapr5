import axios from 'axios';
import SpecializationMapper from '../dtos/SpecializationMapper';
class SpecializationService {
    constructor(apiBaseUrl) {
        this.url = `${apiBaseUrl}/specializations`;
    }
    async getAll() {
        const response = await axios.get(`${this.url}`);
        return response.data;
    }

    async create(model) {
        const dto = SpecializationMapper.toDTO(model);
        const response = await axios.post(`${this.url}`, dto);
        return SpecializationMapper.toModel(response.data);
    }

    async update(id, model) {
        const dto = SpecializationMapper.toDTO(model);
        const response = await axios.patch(`${this.url}/${id}`, dto);
        return SpecializationMapper.toModel(response.data);
    }
    async delete(id) {
        await axios.delete(`${this.url}/${id}`);
    }
}

export default SpecializationService;
