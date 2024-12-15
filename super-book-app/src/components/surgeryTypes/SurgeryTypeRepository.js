import axios from 'axios';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

export class SurgeryTypeRepository {
    static async getAll() {
        const response = await axios.get(`${apiBaseUrl}/roomtype`);
        return response.data;
    }

    static async create(surgeryType) {
        return await axios.post(`${apiBaseUrl}/roomtype`, surgeryType);
    }

    static async update(id, patchData) {
        return await axios.patch(`${apiBaseUrl}/roomtype/${id}`, patchData);
    }

    static async delete(id) {
        return await axios.delete(`${apiBaseUrl}/roomtype/${id}`);
    }
}
