import { Schema, model, Document } from 'mongoose';
import { ISpecializationPersistence } from '../../dataschema/ISpecializationPersistence';

const SpecializationSchema = new Schema<ISpecializationPersistence>({
  specialization: { type: String, required: true, unique: true },
}, { timestamps: true });

export default model<ISpecializationPersistence & Document>('Specialization', SpecializationSchema);

