import axios from 'axios';

export class SpecializationService {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async getSpecializations() {
        const response = await axios.get(`${this.baseUrl}/specializations`);
        return response.data;
    }

    async addSpecialization(dto) {
        console.log("DTO: " ,dto);
        
        const response = await axios.post(`${this.baseUrl}/specializations`, dto);
        return response.data;
    }

    async updateSpecialization(id, dto) {
        const response = await axios.put(`${this.baseUrl}/specializations/${id}`, dto);
        return response.data;
    }
    
    async deleteSpecialization(id) {
        await axios.delete(`${this.baseUrl}/specializations/${id}`);
    }
}