import MedicalRecordService from '../services/MedicalRecordService';

class MedicalRecordViewModel {
    constructor() {
        this.medicalRecordService = new MedicalRecordService(import.meta.env.VITE_API_NODE_URL);
        this.medicalRecord = null;
        this.loading = false;
        this.error = null;
        this.availableConditions = [];
    }

    async fetchMedicalRecord(medicalRecordNumber) {
        this.loading = true;
        this.error = null;
        try {
            const data = await this.medicalRecordService.getByMedicalRecordNumber(medicalRecordNumber);
            this.medicalRecord = data;
        } catch (error) {
            this.error = error.message;
        } finally {
            this.loading = false;
        }
    }

    async fetchAvailableConditions() {
        try {
            const conditions = await this.medicalRecordService.getAllMedicalConditions();
            console.log('Fetched conditions:', conditions); // Debug log
            this.availableConditions = conditions;
            return conditions;
        } catch (error) {
            console.error('Error fetching conditions:', error);
            return [];
        }
    }

    
}

export default MedicalRecordViewModel;
