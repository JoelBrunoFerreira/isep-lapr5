import {ObjectId} from "mongoose";

export default interface IAppointmentDto {
  _id?: string | ObjectId;
  appointmentCode: string;
  requestId: string;
  roomId: string;
  dateTime: string;
  status: string;
}
