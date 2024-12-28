import { Request, Response, NextFunction } from 'express';

export default interface IAllergyController {
  getSpecialization(req: Request, res: Response, next: NextFunction);
  getSpecializationById(req: Request, res: Response, next: NextFunction);
  createSpecialization(req: Request, res: Response, next: NextFunction);
  updateSpecialization(req: Request, res: Response, next: NextFunction);
  deleteSpecialization(req: Request, res: Response, next: NextFunction);
  getSpecializationByCode(req: Request, res: Response, next: NextFunction);
}
