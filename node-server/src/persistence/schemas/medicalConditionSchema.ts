import { Schema, model, Document } from 'mongoose';
import { IMedicalConditionPersistence } from '../../dataschema/IMedicalConditionPersistence';

const medicalConditionSchema = new Schema<IMedicalConditionPersistence>({
  medicalConditionCode: {
    type: String,
    required: true,
    unique: true
  },

  designation:
  { type: String,
    required: true,
    maxlength: 100
  },

  description: {
    type: String,
    maxlength: 2048
  },

  symptoms: {
    type: String,
    maxlength: 2048
  },

}, { timestamps: true });

export default model<IMedicalConditionPersistence & Document>('MedicalCondition', medicalConditionSchema);

