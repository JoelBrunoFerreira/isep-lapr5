import {Appointment} from "../../domain/appointment";

export default interface IAppointmentRepo {
  getAll(): Promise<Appointment[]>;
  getById(id: string): Promise<Appointment | null>;
  create(appointment: Appointment): Promise<Appointment>;
  update(id: string, appointment: Partial<Appointment>): Promise<Appointment | null>;
  delete(id: string): Promise<void>;
}
