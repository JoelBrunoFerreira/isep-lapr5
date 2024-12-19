import IAppointmentService from "./IServices/IAppointmentService";
import IAppointmentDto from "../dto/IAppointmentDto";
import {Result} from "../core/logic/Result";
import {Inject, Service} from "typedi";
import IAppointmentRepo from "./IRepos/IAppointmentRepo";
import AppointmentMap from "../mappers/AppointmentMap";
import AllergyMap from "../mappers/AllergyMap";

@Service()
export default class AppointmentService implements IAppointmentService{

  constructor(@Inject('AppointmentRepo') private appointmentRepo: IAppointmentRepo){}

  public async createAppointment(appointmentDTO: IAppointmentDto): Promise<Result<IAppointmentDto>> {
    const appointment = await AppointmentMap.toDomain(appointmentDTO);
    const createdAppointment = await this.appointmentRepo.create(appointment);
    return Result.ok(AppointmentMap.toDto(createdAppointment));
  }

  public async deleteAppointment(id: string): Promise<Result<void>> {
    const appointment = await this.appointmentRepo.getById(id);
    if (!appointment) {
      return Result.fail('Appointment not found');
    }
    await this.appointmentRepo.delete(id);
    return Result.ok();
  }

  public async getAppointmentById(id: string): Promise<Result<IAppointmentDto>> {
    const appointment = await this.appointmentRepo.getById(id);
    if (!appointment) {
      return Result.fail('Appointment not found');
    }
    return Result.ok(AppointmentMap.toDto(appointment));
  }

  public async getAppointments(): Promise<Result<IAppointmentDto[]>> {
    const appointments = await this.appointmentRepo.getAll();
    return Result.ok(appointments.map(AppointmentMap.toDto));
  }

  public async updateAppointment(id: string, appointmentDTO: Partial<IAppointmentDto>): Promise<Result<IAppointmentDto>> {
    const domainAppointment = await AppointmentMap.toDomain(appointmentDTO);

    const updatedAppointment = await this.appointmentRepo.update(id, domainAppointment);

    if (!updatedAppointment) {
      return Result.fail('Appointment not found');
    }
    return Result.ok(AppointmentMap.toDto(updatedAppointment));
  }

}
