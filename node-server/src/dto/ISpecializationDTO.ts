import {ObjectId} from "mongoose";

export default interface ISpecializationDTO {
  _id?: string | ObjectId;
  specialization: string;
}
