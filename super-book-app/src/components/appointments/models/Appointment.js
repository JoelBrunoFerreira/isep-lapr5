export class Appointment{
    constructor(id, appointmentCode, requestId, roomId, dateTime, status){
        this.id = id;
        this.appointmentCode = appointmentCode;
        this.requestId = requestId;
        this.roomId = roomId;
        this.dateTime = dateTime;
        this.status = status;
    }
}