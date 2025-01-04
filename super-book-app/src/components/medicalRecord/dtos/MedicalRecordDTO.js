export class MedicalRecordDTO {
    constructor({ patientId, medicalConditions, allergies, notes}) {
        this.patientId = patientId;
        this.medicalConditions = medicalConditions || [];
        this.allergies = allergies || [];
        this.notes = notes || '';
    }
}

