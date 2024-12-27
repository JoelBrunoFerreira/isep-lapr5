export class MedicalRecordModel {
    constructor({ id, medicalRecordNumber, medicalConditions, allergies }) {
        this.id = id;
        this.medicalRecordNumber = medicalRecordNumber;
        this.medicalConditions = medicalConditions || [];
        this.allergies = allergies || [];
    }
}