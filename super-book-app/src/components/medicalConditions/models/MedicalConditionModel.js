const icd11Regex = /^[A-Z0-9]{1,4}(\.[0-9A-Z]{1,4})?$/;
const MAX_DESI_LENGTH = 100;
const MAX_DESC_SYM_LENGTH = 2048;

export class MedicalConditionModel {
    constructor({ id, medicalConditionCode, description, designation, symptoms }) {
        this.id = id;
        this.medicalConditionCode = medicalConditionCode;
        this.description = description;
        this.designation = designation;
        this.symptoms = symptoms;
        
        const validationResult = this.validate();

        if (!validationResult.success) {
            throw new Error(validationResult.message);
        }
    }

    // Method to validate the properties based on the rules
    validate() {
        if (!this.medicalConditionCode || !this.designation) {
            return { success: false, message: "medicalConditionCode and designation are required." };
        }
        if (!icd11Regex.test(this.medicalConditionCode)) {
            return { success: false, message: "Invalid ICD-11 code format." };
        }
        if (this.designation.length > MAX_DESI_LENGTH) {
            return { success: false, message: `Designation exceeds maximum length of ${MAX_DESI_LENGTH} characters.` };
        }
        if (this.description && this.description.length > MAX_DESC_SYM_LENGTH) {
            return { success: false, message: `Description exceeds maximum length of ${MAX_DESC_SYM_LENGTH} characters.` };
        }
        if (this.symptoms && this.symptoms.length > MAX_DESC_SYM_LENGTH) {
            return { success: false, message: `Symptoms exceeds maximum length of ${MAX_DESC_SYM_LENGTH} characters.` };
        }
        return { success: true, message: "Validation successful" };
    }
}