import { ObjectId } from 'mongoose';

export interface ISpecializationPersistence {
  _id: string | ObjectId;
  specializationCode: string;
  designation: string;
  description?: string;
}
