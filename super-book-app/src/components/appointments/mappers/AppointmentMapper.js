import { AppointmentDTO } from '../dto/appointmentDto';
import { Appointment } from '../models/Appointment';

export class AppointmentMapper{
    static toDTO(appointment){
        return new AppointmentDTO(appointment.appointmentCode, appointment.requestId, appointment.roomId, appointment.dateTime, appointment.status);
    }

    static toModel(appointmentDTO, id = null){
        return new Appointment(id || appointmentDTO._id, appointmentDTO.appointmentCode, appointmentDTO.requestId, appointmentDTO.roomId, appointmentDTO.dateTime, appointmentDTO.status);
    }
}