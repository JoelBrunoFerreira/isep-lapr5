import { Service, Inject } from 'typedi';
import IMedicalRecordDTO from '../dto/IMedicalRecordDTO';
import IMedicalRecordRepo from './IRepos/IMedicalRecordRepo';
import IMedicalRecordService from './IServices/IMedicalRecordService';
import { Result } from '../core/logic/Result';
import MedicalRecordMap from '../mappers/MedicalRecordMap';
import { Types } from 'mongoose';

@Service()
export default class MedicalRecordService implements IMedicalRecordService {
  constructor(
    @Inject('MedicalRecordRepo') private medicalRecordRepo: IMedicalRecordRepo
  ) {}

  public async getMedicalRecords(): Promise<Result<(IMedicalRecordDTO & { id: string })[]>> {
    const medicalRecords = await this.medicalRecordRepo.getAll();
    return Result.ok(medicalRecords.map(MedicalRecordMap.toDTO));
  }

  public async getMedicalRecordById(id: string): Promise<Result<IMedicalRecordDTO>> {
    const medicalRecord = await this.medicalRecordRepo.getById(id);
    if (!medicalRecord) {
      return Result.fail('Medical Record not found');
    }
    return Result.ok(MedicalRecordMap.toDTO(medicalRecord));
  }

  public async createMedicalRecord(medicalRecordDTO: IMedicalRecordDTO): Promise<Result<IMedicalRecordDTO>> {
    try {
      const existing = await this.medicalRecordRepo.findByPatientId(medicalRecordDTO.patientId);
      if (existing) {
        return Result.fail('A medical record already exists for this patient');
      }

      const medicalRecord = MedicalRecordMap.toPersistence(medicalRecordDTO);
      const newMedicalRecord = await this.medicalRecordRepo.create(medicalRecord);
      return Result.ok(MedicalRecordMap.toDTO(newMedicalRecord));
    } catch (error) {
      if (error.code === 11000) { // MongoDB duplicate key error
        return Result.fail('A medical record already exists for this patient');
      }
      throw error;
    }
  }

  public async updateMedicalRecord(id: string, medicalRecordDTO: Partial<IMedicalRecordDTO>): Promise<Result<IMedicalRecordDTO>> {
    try {
      const updateData = {
        ...medicalRecordDTO,
        medicalConditions: medicalRecordDTO.medicalConditions?.map(id =>
          new Types.ObjectId(typeof id === 'string' ? id : id.toString())
        ),
        allergies: medicalRecordDTO.allergies?.map(id =>
          new Types.ObjectId(typeof id === 'string' ? id : id.toString())
        ),
        notes: medicalRecordDTO.notes
      };

      const updatedMedicalRecord = await this.medicalRecordRepo.update(id, updateData);

      if (!updatedMedicalRecord) {
        return Result.fail('Medical Record not found');
      }

      return Result.ok(MedicalRecordMap.toDTO(updatedMedicalRecord));
    } catch (error) {
      console.error('Error in updateMedicalRecord:', error);
      return Result.fail('Failed to update medical record');
    }
  }

  public async deleteMedicalRecord(id: string): Promise<Result<void>> {
    const medicalRecord = await this.medicalRecordRepo.getById(id);
    if (!medicalRecord) {
      return Result.fail('Medical Record not found');
    }
    await this.medicalRecordRepo.delete(id);
    return Result.ok();
  }

  public async searchMedicalRecords(query: string): Promise<Result<IMedicalRecordDTO[]>> {
    try {
      const medicalRecords = await this.medicalRecordRepo.search(query);
      return Result.ok(medicalRecords.map(MedicalRecordMap.toDTO));
    } catch (error) {
      console.error('Error searching medical records:', error);
      return Result.fail('Failed to search medical records');
    }
  }

  public async findByMedicalCondition(medicalConditionId: string): Promise<Result<IMedicalRecordDTO[]>> {
    try {
      const medicalRecords = await this.medicalRecordRepo.findByMedicalConditionId(medicalConditionId);
      return Result.ok(medicalRecords.map(MedicalRecordMap.toDTO));
    } catch (error) {
      return Result.fail('Failed to find medical records');
    }
  }

  public async getMedicalRecordByPatientId(patientId: string): Promise<Result<IMedicalRecordDTO>> {
    try {
      const medicalRecord = await this.medicalRecordRepo.findByPatientId(patientId);
      if (!medicalRecord) {
        return Result.fail('Medical Record not found for this patient');
      }
      return Result.ok(MedicalRecordMap.toDTO(medicalRecord));
    } catch (error) {
      console.error('Error getting medical record by patient ID:', error);
      return Result.fail('Failed to get medical record');
    }
  }

  public async downloadMedicalRecord(id: string): Promise<Result<IMedicalRecordDTO>> {
    try {
      const medicalRecord = await this.medicalRecordRepo.getById(id);
      if (!medicalRecord) {
        return Result.fail('Medical Record not found');
      }
      return Result.ok(MedicalRecordMap.toDTO(medicalRecord));
    } catch (error) {
      console.error('Error downloading medical record:', error);
      return Result.fail('Failed to download medical record');
    }
  }

}
