import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";

import IMedicalRecordService from '../services/IServices/IMedicalRecordService';
import IMedicalRecordDTO from '../dto/IMedicalRecordDTO';
import IMedicalRecordController from './IControllers/IMedicalRecordController';

@Service()
export default class MedicalRecordController implements IMedicalRecordController {
  constructor(
    @Inject(config.services.medicalRecord.name) private medicalRecordServiceInstance: IMedicalRecordService
  ) { }

  public async getMedicalRecords(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await this.medicalRecordServiceInstance.getMedicalRecords();
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async getMedicalRecordById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.medicalRecordServiceInstance.getMedicalRecordById(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async createMedicalRecord(req: Request, res: Response, next: NextFunction) {
    try {
      //console.log("BE:");

      const medicalRecordDTO = req.body as IMedicalRecordDTO;

      //console.log("dto:", medicalRecordDTO);

      const result = await this.medicalRecordServiceInstance.createMedicalRecord(medicalRecordDTO);
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(201).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async updateMedicalRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const medicalRecordDTO = req.body as Partial<IMedicalRecordDTO>;
      const result = await this.medicalRecordServiceInstance.updateMedicalRecord(id, medicalRecordDTO);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async deleteMedicalRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const result = await this.medicalRecordServiceInstance.deleteMedicalRecord(id);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json({ message: "Medical record deleted!" });
    } catch (error) {
      return next(error);
    }
  }

  public async searchMedicalRecords(req: Request, res: Response, next: NextFunction) {
    try {
      const { query } = req.query;
      const result = await this.medicalRecordServiceInstance.searchMedicalRecords(query as string);
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async findByMedicalCondition(req: Request, res: Response, next: NextFunction) {
    try {
      const { conditionId } = req.params;
      const result = await this.medicalRecordServiceInstance.findByMedicalCondition(conditionId);
      if (result.isFailure) {
        return res.status(400).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async getMedicalRecordByPatientId(req: Request, res: Response, next: NextFunction) {
    try {
      const { patientId } = req.params;
      const result = await this.medicalRecordServiceInstance.getMedicalRecordByPatientId(Number(patientId));
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }
}
