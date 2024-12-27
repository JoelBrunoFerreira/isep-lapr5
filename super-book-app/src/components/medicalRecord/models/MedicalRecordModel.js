export class MedicalRecordModel {
    constructor({ id, medicalRecordNumber, medicalConditions, allergies, notes }) {
        this.id = id;
        this.medicalRecordNumber = medicalRecordNumber;
        this.medicalConditions = medicalConditions || [];
        this.allergies = allergies || [];
        this.notes = notes;
    }
}