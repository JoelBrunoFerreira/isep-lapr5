import { Schema, model, Document } from 'mongoose';
import { ISpecializationPersistence } from '../../dataschema/ISpecializationPersistence';

const SpecializationSchema = new Schema<ISpecializationPersistence>({
  specializationCode: { type: String, required: true, unique: true },
  designation: { type: String, required: true },
  description: { type: String },
}, { timestamps: true });

export default model<ISpecializationPersistence & Document>('Specialization', SpecializationSchema);

