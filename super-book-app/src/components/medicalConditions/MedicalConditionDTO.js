class MedicalConditionDTO {
    constructor({ id, medicalConditionCode, description, designation, symptoms }) {
      this.id = id || null;
      this.medicalConditionCode = medicalConditionCode;
      this.description = description;
      this.designation = designation;
      this.symptoms = symptoms;
    }
  }
  
  export default MedicalConditionDTO;
  