import { Types } from 'mongoose';

export interface IMedicalRecordPersistence {
  _id: Types.ObjectId;
  patientId: string;
  medicalConditions?: Types.ObjectId[];
  allergies?: Types.ObjectId[];
  notes?: string;
}
