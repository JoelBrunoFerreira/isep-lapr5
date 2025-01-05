import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {Result} from "../core/logic/Result";
import {Guard} from "../core/logic/Guard";
import IAppointmentDto from "../dto/IAppointmentDto";
import { AppointmentStatus } from "./appointmentStatus"

interface AppointmentProps {
  appointmentCode: string;
  requestId: string;
  roomId: string;
  dateTime: Date;
  status: AppointmentStatus;
}

export class Appointment extends AggregateRoot<AppointmentProps>{
  get id(): UniqueEntityID{
    return this._id;
  }

  get appointmentCode(): string {
    return this.props.appointmentCode;
  }

  get requestId(): string {
    return this.props.requestId;
  }

  get roomId(): string {
    return this.props.roomId;
  }
  set roomId(value: string) {
    this.props.roomId = value;
  }

  get dateTime(): Date {
    return this.props.dateTime;
  }

  get status(): AppointmentStatus {
    return this.props.status;
  }
  set status(value: AppointmentStatus) {
    this.props.status = value;
  }

  private constructor(props: AppointmentProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(appointmentDto: IAppointmentDto, id?: UniqueEntityID): Result<Appointment> {
    const guardedProps = [
      { argument: appointmentDto.requestId, argumentName: 'requestId' },
      { argument: appointmentDto.roomId, argumentName: 'roomId' },
      { argument: appointmentDto.dateTime, argumentName: 'dateTime' },
      { argument: appointmentDto.status, argumentName: 'status' }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if(!guardResult.succeeded) {
      return Result.fail<Appointment>(guardResult.message);
    }
    else{
      const props : AppointmentProps = {
        appointmentCode: appointmentDto.appointmentCode,
        requestId: appointmentDto.requestId,
        roomId: appointmentDto.roomId,
        dateTime: new Date(appointmentDto.dateTime),
        status: appointmentDto.status as AppointmentStatus,
      }

      const appointment = new Appointment({
        ...props
      }, id);

      return Result.ok<Appointment>(appointment);
    }

  }


}
