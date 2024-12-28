const snomedRegex = /^\d{6,9}$/; //6 to 9 digits
const MAX_DESI_LENGTH = 100;
const MAX_DESC_SYM_LENGTH = 2048;

export class SpecializationModel {
    constructor({ id, specializationCode, description, designation }) {
        this.id = id;
        this.specializationCode = specializationCode;
        this.description = description;
        this.designation = designation;

        const validationResult = this.validate();

        if (!validationResult.success) {
            throw new Error(validationResult.message);
        }
    }

    // Method to validate the properties based on the rules
    validate() {
        if (!this.specializationCode || !this.designation) {
            return { success: false, message: "specializationCode and designation are required." };
        }
        if (!snomedRegex.test(this.specializationCode)) {
            return { success: false, message: "Invalid SNOMED code format. Please insert a code with 6 to 9 digits." };
        }
        if (this.designation.length > MAX_DESI_LENGTH) {
            return { success: false, message: `Designation exceeds maximum length of ${MAX_DESI_LENGTH} characters.` };
        }
        if (this.description && this.description.length > MAX_DESC_SYM_LENGTH) {
            return { success: false, message: `Description exceeds maximum length of ${MAX_DESC_SYM_LENGTH} characters.` };
        }
        
        return { success: true, message: "Validation successful" };
    }
}