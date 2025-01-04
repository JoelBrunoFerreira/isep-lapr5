import { Request, Response, NextFunction } from 'express';

export default interface ISpecializationController {
  getSpecialization(req: Request, res: Response, next: NextFunction);
  getSpecializationById(req: Request, res: Response, next: NextFunction);
  createSpecialization(req: Request, res: Response, next: NextFunction);
  updateSpecialization(req: Request, res: Response, next: NextFunction);
  deleteSpecialization(req: Request, res: Response, next: NextFunction);
  getSpecializationByCode(req: Request, res: Response, next: NextFunction);
  searchSpecializations(req: Request, res: Response, next: NextFunction);
}
