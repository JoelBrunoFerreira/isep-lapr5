import axios from 'axios';
import MedicalRecordMapper from '../dtos/MedicalRecordMapper';

class MedicalRecordService {
    constructor(apiBaseUrl) {
        this.apiBaseUrl = apiBaseUrl;
    }
    //Get By Id (MedicalRecordNumber == PatientId)
    async getByMedicalRecordNumber(id) {
        const response = await axios.get(`${this.apiBaseUrl}/medicalRecord/patient${id}`);
        return response.data;
    }
    async create(model) {
        //console.log("FE SERVICE:");
        const dto = MedicalRecordMapper.toDTO(model);
        //console.log("dto: ", dto);        
        const response = await axios.post(`${this.apiBaseUrl}/medicalRecord`, dto);
        //console.log("response: ", response.data);
        return MedicalRecordMapper.toModel(response.data);
    }
}

export default MedicalRecordService;
