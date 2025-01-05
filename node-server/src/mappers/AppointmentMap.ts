import { Appointment } from '../domain/appointment';
import IAppointmentDto from '../dto/IAppointmentDto';
import IAppointmentPersistence from '../dataschema/IAppointmentPersistence';
import { UniqueEntityID } from '../core/domain/UniqueEntityID';

export default class AppointmentMap {
  public static toDto(appointment: Appointment): IAppointmentDto {
    return {
      _id: appointment.id.toString(),
      appointmentCode: appointment.appointmentCode,
      requestId: appointment.requestId,
      roomId: appointment.roomId,
      dateTime: appointment.dateTime.toString(),
      status: appointment.status,
    };
  }

  public static async toDomain(raw: any, identity?: string): Promise<Appointment> {

    const uniqueId = new UniqueEntityID(raw._id ? raw._id.toString():identity);

    const appointmentOrError = Appointment.create(
      {
        appointmentCode: raw.appointmentCode,
        requestId: raw.requestId,
        roomId: raw.roomId,
        dateTime: raw.dateTime.toString(),
        status: raw.status,
      },
      uniqueId,
    );

    appointmentOrError.isFailure ? console.log(appointmentOrError.error) : '';

    return appointmentOrError.isSuccess ? appointmentOrError.getValue() : null;
  }

  public static toPersistence(appointment: Appointment): IAppointmentPersistence {
    return {
      appointmentCode: appointment.appointmentCode,
      requestId: appointment.requestId,
      roomId: appointment.roomId,
      dateTime: appointment.dateTime.toString(),
      status: appointment.status,
    } as IAppointmentPersistence;
  }
}
