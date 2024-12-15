export class SurgeryTypeDTO {
    constructor({ internalCode, designation, description, surgeryTypeId }) {
        this.internalCode = internalCode;
        this.designation = designation;
        this.description = description;
        this.surgeryTypeId = surgeryTypeId || null;
    }
}
