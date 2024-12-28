import axios from 'axios';
import MedicalRecordMapper from '../dtos/MedicalRecordMapper';

class MedicalRecordService {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
    }

    async getByMedicalRecordNumber(medicalRecordNumber) {
        try {
            const response = await fetch(`${this.baseUrl}/medicalRecord/patient/${medicalRecordNumber}`);
            if (!response.ok) {
                throw new Error('Failed to fetch medical record');
            }
            return await response.json();
        } catch (error) {
            throw new Error(`Error fetching medical record: ${error.message}`);
        }
    }

    async getAllMedicalConditions() {
        try {
            const response = await fetch(`${this.baseUrl}/medicalCondition`);
            if (!response.ok) {
                throw new Error('Failed to fetch medical conditions');
            }
            return await response.json();
        } catch (error) {
            throw new Error(`Error fetching medical conditions: ${error.message}`);
        }
    }

    async create(model) {
        //console.log("FE SERVICE:");
        const dto = MedicalRecordMapper.toDTO(model);
        //console.log("dto: ", dto);        
        const response = await axios.post(`${this.baseUrl}/medicalRecord`, dto);
        //console.log("response: ", response.data);
        return MedicalRecordMapper.toModel(response.data);
    }

    async updateMedicalRecord(medicalRecordNumber, updatedData) {
        try {
            const response = await fetch(`${this.baseUrl}/medicalRecord/${medicalRecordNumber}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(updatedData)
            });
            
            if (!response.ok) {
                throw new Error('Failed to update medical record');
            }
            
            return await response.json();
        } catch (error) {
            throw new Error(`Error updating medical record: ${error.message}`);
        }
    }

    async getAllAllergies() {
        try {
            const response = await fetch(`${this.baseUrl}/allergies`);
            if (!response.ok) {
                throw new Error('Failed to fetch allergies');
            }
            return await response.json();
        } catch (error) {
            throw new Error(`Error fetching allergies: ${error.message}`);
        }
    }
}

export default MedicalRecordService;
