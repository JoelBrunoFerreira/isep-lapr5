export class MedicalRecordDTO {
    constructor({ patientId, medicalConditions}) {
        this.patientId = patientId;
        this.medicalConditions = medicalConditions || [];
    }
}

