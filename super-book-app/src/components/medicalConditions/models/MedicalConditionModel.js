export class MedicalConditionModel {
    constructor({ id, medicalConditionCode, description, designation, symptoms }) {
        this.id = id;
        this.medicalConditionCode = medicalConditionCode;
        this.description = description;
        this.designation = designation;
        this.symptoms = symptoms;
    }
}