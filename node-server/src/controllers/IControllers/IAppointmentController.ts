import { Request, Response, NextFunction } from 'express';

export default interface IAppointmentController {
  getAppointments(req: Request, res: Response, next: NextFunction);
  getAppointmentById(req: Request, res: Response, next: NextFunction);
  createAppointment(req: Request, res: Response, next: NextFunction);
  updateAppointment(req: Request, res: Response, next: NextFunction);
  deleteAppointment(req: Request, res: Response, next: NextFunction);
}
