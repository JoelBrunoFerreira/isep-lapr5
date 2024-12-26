import axios from 'axios';
//TODO import MedicalConditionMapper from '../dtos/MedicalConditionMapper';


class MedicalConditionService {
    constructor(apiBaseUrl) {
        this.apiBaseUrl = apiBaseUrl;
    }
    /* Necessário? Medical Record será único quando visualizado...
    async getAll() {
        const response = await axios.get(`${this.apiBaseUrl}/medicalCondition`);
        return response.data;
    }*/
   //Get By Id (MedicalRecordNumber or PatientId)
   async getByMedicalRecordNumber(id) {
    const response = await axios.get(`${this.apiBaseUrl}/medicalCondition/${id}`);
    return response.data;
}

    async create(model) {
        const dto = MedicalConditionMapper.toDTO(model);
        const response = await axios.post(`${this.apiBaseUrl}/medicalCondition`, dto);
        return MedicalConditionMapper.toModel(response.data);
    }

    async update(id, model) {
        const dto = MedicalConditionMapper.toDTO(model);
        const response = await axios.patch(`${this.apiBaseUrl}/medicalCondition/${id}`, dto);
        return MedicalConditionMapper.toModel(response.data);
    }
    async delete(id) {
        await axios.delete(`${this.apiBaseUrl}/medicalCondition/${id}`);
    }
}

export default MedicalConditionService;
