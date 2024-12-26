import axios from 'axios';

export class AllergyService {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async fetchAllergies() {
        const response = await axios.get(`${this.baseUrl}/allergies`);
        return response.data;
    }

    async addAllergy(dto) {
        const response = await axios.post(`${this.baseUrl}/allergies`, dto);
        return response.data;
    }

    async updateAllergy(id, dto) {
        const response = await axios.put(`${this.baseUrl}/allergies/${id}`, dto);
        return response.data;
    }

    async deleteAllergy(id) {
        await axios.delete(`${this.baseUrl}/allergies/${id}`);
    }
}