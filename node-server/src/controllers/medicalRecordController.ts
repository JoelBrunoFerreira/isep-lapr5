import { Request, Response, NextFunction } from 'express';
import { Inject, Service } from 'typedi';
import config from "../../config";
import archiver from 'archiver';
import archiverZipEncrypted from 'archiver-zip-encrypted';

import IMedicalRecordService from '../services/IServices/IMedicalRecordService';
import IMedicalRecordDTO from '../dto/IMedicalRecordDTO';
import IMedicalRecordController from './IControllers/IMedicalRecordController';

archiver.registerFormat('zip-encrypted', archiverZipEncrypted);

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
      const result = await this.medicalRecordServiceInstance.getMedicalRecordByPatientId(patientId);
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }
      return res.status(200).json(result.getValue());
    } catch (error) {
      return next(error);
    }
  }

  public async downloadMedicalRecord(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: patientId } = req.params;
      
      // Use the same logic as getMedicalRecordByPatientId
      const medicalRecord = await this.medicalRecordServiceInstance.getMedicalRecordByPatientId(patientId);
      
      if (!medicalRecord) {
        return res.status(404).json({
          errors: [{
            message: `No medical record found for patient ID ${patientId}`
          }]
        });
      }

      const fileName = `medical_record_patient_${patientId}.json`;

      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename=${fileName}`);
      return res.json(medicalRecord);
    } catch (error) {
      console.log('Download error:', error);
      return next(error);
    }
  }

  public async downloadMedicalRecordAsZip(req: Request, res: Response, next: NextFunction) {
    try {
      const { id: patientId } = req.params;

      const result = await this.medicalRecordServiceInstance.getMedicalRecordByPatientId(patientId);
      
      if (result.isFailure) {
        return res.status(404).json(result.error);
      }

      const medicalRecord = result.getValue();
      const fileName = `medical_record_${patientId}.zip`;

      // Create the archive with encryption
      const archive = archiver.create('zip-encrypted', {
        zlib: { level: 9 },
        encryptionMethod: 'aes256',
        password: medicalRecord.patientId 
      });

      archive.on('ready', () => {
        res.setHeader('Content-Type', 'application/zip');
        res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
        res.setHeader('Content-Transfer-Encoding', 'binary');
      });

      archive.pipe(res);

      archive.append(JSON.stringify(medicalRecord, null, 2), { name: 'medical_record.json' });

      await archive.finalize();

    } catch (error) {
      return next(error);
    }
  }
}
