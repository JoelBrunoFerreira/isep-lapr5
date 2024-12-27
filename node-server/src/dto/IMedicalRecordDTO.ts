import { ObjectId } from 'mongoose';
import IMedicalConditionDTO from './IMedicalConditionDTO';

export default interface IMedicalRecordDTO {
    patientId: string;
    medicalConditions?: (string | ObjectId | IMedicalConditionDTO)[];
  }
