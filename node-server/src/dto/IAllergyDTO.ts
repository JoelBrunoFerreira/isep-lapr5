import {ObjectId} from "mongoose";

export default interface IAllergyDTO {
  _id?: string | ObjectId;
  allergyCode: string;
  designation: string;
  description?: string;
}
