import MedicalRecordService from '../services/MedicalRecordService';

class MedicalRecordViewModel {
    constructor() {
        this.medicalRecordService = new MedicalRecordService(import.meta.env.VITE_API_NODE_URL);
        this.medicalRecord = null;
        this.loading = false;
        this.error = null;
    }

    async fetchMedicalRecord(medicalRecordNumber) {
        this.loading = true;
        this.error = null;
        try {
            const data = await this.medicalRecordService.getByMedicalRecordNumber(medicalRecordNumber);
            this.medicalRecord = data;
        } catch (error) {
            this.error = error.message;
            throw error;
        } finally {
            this.loading = false;
        }
    }
}

export default MedicalRecordViewModel;
