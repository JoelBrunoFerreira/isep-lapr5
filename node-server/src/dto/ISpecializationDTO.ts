import {ObjectId} from "mongoose";

export default interface ISpecializationDTO {
  _id?: string | ObjectId;
  specializationCode: string;
  designation: string;
  description?: string;
}
