import IAppointmentPersistence from "../../dataschema/IAppointmentPersistence";
import {Document, model, Schema} from "mongoose";

const AppointmentSchema = new Schema<IAppointmentPersistence>({
  appointmentCode:{ type: String , required: true , unique: true },
  requestId:{ type: String , required: true , unique: true },
  roomId:{ type: String , required: true},
  dateTime:{ type: String , required: true },
  status:{ type: String , required: true },
}, {timestamps: true });

export default model<IAppointmentPersistence & Document>('Appointment', AppointmentSchema);
