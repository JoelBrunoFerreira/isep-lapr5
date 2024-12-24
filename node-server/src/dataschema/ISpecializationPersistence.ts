import { ObjectId } from 'mongoose';

export interface ISpecializationPersistence {
  _id: string | ObjectId;
  specialization: string;
}
