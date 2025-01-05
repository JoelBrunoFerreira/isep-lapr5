import { Request, Response, NextFunction } from 'express';

export default interface IMedicalRecordController {
  getMedicalRecords(req: Request, res: Response, next: NextFunction);
  getMedicalRecordById(req: Request, res: Response, next: NextFunction);
  createMedicalRecord(req: Request, res: Response, next: NextFunction);
  updateMedicalRecord(req: Request, res: Response, next: NextFunction);
  deleteMedicalRecord(req: Request, res: Response, next: NextFunction);
  searchMedicalRecords(req: Request, res: Response, next: NextFunction);
  findByMedicalCondition(req: Request, res: Response, next: NextFunction);
  getMedicalRecordByPatientId(req: Request, res: Response, next: NextFunction);
  downloadMedicalRecord(req: Request, res: Response, next: NextFunction);
  downloadMedicalRecordAsZip(req: Request, res: Response, next: NextFunction);
}
