import {Inject, Service} from "typedi";
import IAppointmentController from "./IControllers/IAppointmentController";
import { Request, Response, NextFunction } from 'express';
import config from "../../config";
import IAppointmentService from "../services/IServices/IAppointmentService";
import IAppointmentDto from "../dto/IAppointmentDto";

@Service()
export default class AppointmentController implements IAppointmentController {
  constructor(
    @Inject(config.services.appointment.name) private appointmentServiceInstance : IAppointmentService
  ) {}

  public async createAppointment(req: Request, res: Response, next: NextFunction) {
    try{
      const appointmentDto = req.body as IAppointmentDto;
      const result = await  this.appointmentServiceInstance.createAppointment(appointmentDto);
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(201).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async deleteAppointment(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.appointmentServiceInstance.deleteAppointment(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json({ message: "Appointment deleted!"});
    } catch (error) {
      return next(error);
    }
  }

  public async getAppointmentById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.appointmentServiceInstance.getAppointmentById(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async getAppointments(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.appointmentServiceInstance.getAppointments();
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async updateAppointment(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const appointmentDTO = req.body as Partial<IAppointmentDto>;
      const result = await this.appointmentServiceInstance.updateAppointment(id, appointmentDTO);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }
}
