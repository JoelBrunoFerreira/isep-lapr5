import {AggregateRoot} from "../core/domain/AggregateRoot";
import {UniqueEntityID} from "../core/domain/UniqueEntityID";
import {AppointmentId} from "./appointmentId";
import {Result} from "../core/logic/Result";
import {Guard} from "../core/logic/Guard";

interface AppointmentProps {
  appointmentCode: string;
  requestId: string;
  roomId: string;
  dateTime: Date;
  status: AppointmentStatus;
}

export class Appointment extends AggregateRoot<AppointmentProps>{
  get id(): UniqueEntityID{
    return this.id;
  }
  get appointmentId(): AppointmentId{
    return AppointmentId.caller(this.id);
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

  public static create(props: AppointmentProps, id?: UniqueEntityID): Result<Appointment> {
    const guardedProps = [
      { argument: props.requestId, argumentName: 'requestId' },
      { argument: props.roomId, argumentName: 'roomId' },
      { argument: props.dateTime, argumentName: 'dateTime' },
      { argument: props.status, argumentName: 'status' }
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardedProps);

    if(!guardResult.succeeded) {
      return Result.fail<Appointment>(guardResult.message);
    }
    else{
      const appointment = new Appointment({
        ...props
      }, id);

      return Result.ok<Appointment>(appointment);
    }

  }


}
