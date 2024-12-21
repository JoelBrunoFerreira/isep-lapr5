export class MedicalConditionDTO {
    constructor({ medicalConditionCode, description, designation, symptoms }) {
        this.medicalConditionCode = medicalConditionCode;
        this.description = description;
        this.designation = designation;
        this.symptoms = symptoms;
    }
}
