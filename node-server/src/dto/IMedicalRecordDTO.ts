import { ObjectId } from 'mongoose';
import IMedicalConditionDTO from './IMedicalConditionDTO';
import IAllergyDTO from './IAllergyDTO';

export default interface IMedicalRecordDTO {
    patientId?: string;
    medicalConditions?: (string | ObjectId | IMedicalConditionDTO)[];
    allergies?: (string | ObjectId | IAllergyDTO)[];
    notes?: string;
  }
