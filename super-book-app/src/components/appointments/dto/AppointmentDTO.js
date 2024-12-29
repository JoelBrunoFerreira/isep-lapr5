export class AppointmentDTO{
    constructor(appointmentCode, requestId, roomId, dateTime, status){
        this.appointmentCode = appointmentCode;
        this.requestId = requestId;
        this.roomId = roomId;
        this.dateTime = dateTime;
        this.status = status;
    }
}