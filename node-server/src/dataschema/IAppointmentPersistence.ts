import {ObjectId} from "mongoose";

export default interface IAppointmentPersistence {
  _id: ObjectId;
  appointmentCode: string;
  requestId: string;
  roomId: string;
  dateTime: string;
  status: string;
}
