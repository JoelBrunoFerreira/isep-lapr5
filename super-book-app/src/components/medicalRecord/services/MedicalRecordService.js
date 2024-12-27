import axios from 'axios';
//TODO import MedicalConditionMapper from '../dtos/MedicalConditionMapper';


class MedicalRecordService {
    constructor(apiBaseUrl) {
        this.apiBaseUrl = apiBaseUrl;
    }

    //Get By Id (MedicalRecordNumber == PatientId)
   async getByMedicalRecordNumber(id) {
    const response = await axios.get(`${this.apiBaseUrl}/medicalRecord/patient${id}`);
    return response.data;


}

}

export default MedicalRecordService;
