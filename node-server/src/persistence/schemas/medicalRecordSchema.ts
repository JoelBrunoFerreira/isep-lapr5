import { Schema, model, Document } from 'mongoose';
import { IMedicalRecordPersistence } from '../../dataschema/IMedicalRecordPersistence';

const medicalRecordSchema = new Schema({
  patientId: {
    type: String,
    required: true,
    unique: true
  },

  medicalConditions: [{
    type: Schema.Types.ObjectId,
    ref: 'MedicalCondition',
    required: false
  }]
}, { timestamps: true });

export default model<IMedicalRecordPersistence & Document>('MedicalRecord', medicalRecordSchema);
