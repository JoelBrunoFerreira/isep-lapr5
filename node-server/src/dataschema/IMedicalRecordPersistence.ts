import { Types } from 'mongoose';

export interface IMedicalRecordPersistence {
  _id: Types.ObjectId;
  patientId: number;
  medicalConditions: Types.ObjectId[];
}