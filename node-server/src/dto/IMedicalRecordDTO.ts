import { ObjectId } from 'mongoose';
import IMedicalConditionDTO from './IMedicalConditionDTO';

export default interface IMedicalRecordDTO {
    patientId: number;
    medicalConditions: (string | ObjectId | IMedicalConditionDTO)[];
  }