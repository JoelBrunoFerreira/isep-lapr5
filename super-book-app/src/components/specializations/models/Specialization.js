/*const snomedRegex = /^\d{6,9}$/; //6 to 9 digits
const MAX_DESI_LENGTH = 100;
const MAX_DESC_SYM_LENGTH = 2048;*/

export class Specialization {
    constructor(id, specializationCode, designation, description) {
        this.id = id;
        this.specializationCode = specializationCode;
        this.designation = designation;
        this.description = description;
    }
}