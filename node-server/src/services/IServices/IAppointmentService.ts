import {Result} from "../../core/logic/Result";
import IAppointmentDto from "../../dto/IAppointmentDto";

export default interface IAppointmentService {
  getAppointments(): Promise<Result<IAppointmentDto[]>>;
  getAppointmentById(id: string): Promise<Result<IAppointmentDto>>;
  createAppointment(appointmentDTO: IAppointmentDto): Promise<Result<IAppointmentDto>>;
  updateAppointment(id: string, appointmentDTO: Partial<IAppointmentDto>): Promise<Result<IAppointmentDto>>;
  deleteAppointment(id: string): Promise<Result<void>>;
}
