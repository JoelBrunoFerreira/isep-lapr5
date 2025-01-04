import { Service, Inject } from 'typedi';
import { Document, Model, Types } from "mongoose";
import { IMedicalRecordPersistence } from '../dataschema/IMedicalRecordPersistence';
import IMedicalRecordRepo from '../services/IRepos/IMedicalRecordRepo';
import MedicalRecord from '../persistence/schemas/medicalRecordSchema';

@Service()
export default class medicalRecordRepo implements IMedicalRecordRepo {
  private models: any;

  constructor(
    @Inject('medicalRecordSchema') private medicalRecordSchema: Model<IMedicalRecordPersistence & Document>,
  ) {}

  public async getAll(): Promise<IMedicalRecordPersistence[]> {
    const medicalRecords = await MedicalRecord.find()
      .populate('medicalConditions')
      .populate('allergies');
    return medicalRecords.map((medicalRecord) => ({
      _id: medicalRecord._id,
      patientId: medicalRecord.patientId,
      medicalConditions: medicalRecord.medicalConditions,
      allergies: medicalRecord.allergies,
      notes: medicalRecord.notes
    }));
  }

  public async getById(id: string): Promise<IMedicalRecordPersistence | null> {
    const medicalRecord = await MedicalRecord.findById(id)
      .populate('medicalConditions')
      .populate('allergies');
    if (!medicalRecord) return null;
    return {
      _id: medicalRecord._id,
      patientId: medicalRecord.patientId,
      medicalConditions: medicalRecord.medicalConditions,
      allergies: medicalRecord.allergies,
      notes: medicalRecord.notes
    };
  }


  public async create(medicalRecord: IMedicalRecordPersistence): Promise<IMedicalRecordPersistence> {
    const createdMedicalRecord = await MedicalRecord.create(medicalRecord);
    return {
      _id: createdMedicalRecord._id,
      patientId: createdMedicalRecord.patientId,
      medicalConditions: createdMedicalRecord.medicalConditions,
      allergies: createdMedicalRecord.allergies,
      notes: createdMedicalRecord.notes
    };
  }

  public async update(id: string, medicalRecord: Partial<IMedicalRecordPersistence>): Promise<IMedicalRecordPersistence | null> {
    try {
      const { _id, ...updateData } = medicalRecord;

      const updatedMedicalRecord = await MedicalRecord.findByIdAndUpdate(
        id,
        { $set: updateData },
        {
          new: true,
          runValidators: true
        }
      ).populate('medicalConditions').populate('allergies').populate('notes');

      if (!updatedMedicalRecord) {
        return null;
      }

      return {
        _id: updatedMedicalRecord._id,
        patientId: updatedMedicalRecord.patientId,
        medicalConditions: updatedMedicalRecord.medicalConditions,
        allergies: updatedMedicalRecord.allergies,
        notes: updatedMedicalRecord.notes
      };
    } catch (error) {
      console.error('Error updating medical record:', error);
      throw error;
    }
  }

  public async delete(id: string): Promise<void> {
    const deletedMedicalRecord = await MedicalRecord.findByIdAndDelete(id);
    if (!deletedMedicalRecord) {
      throw new Error('Medical Record not found');
    }
  }

  public async findByPatientId(patientId: string): Promise<IMedicalRecordPersistence | null> {
    const medicalRecord = await MedicalRecord.findOne({ patientId }).populate('medicalConditions').populate('allergies');
    if (!medicalRecord) return null;
    return {
      _id: medicalRecord._id,
      patientId: medicalRecord.patientId,
      medicalConditions: medicalRecord.medicalConditions,
      allergies:medicalRecord.allergies,
      notes:medicalRecord.notes
    };
  }

  public async search(query: string): Promise<IMedicalRecordPersistence[]> {
    const medicalRecords = await MedicalRecord.find()
      .populate({
        path: 'medicalConditions',
        match: {
          $or: [
            { medicalConditionCode: { $regex: query, $options: 'i' } },
            { designation: { $regex: query, $options: 'i' } },
            { description: { $regex: query, $options: 'i' } }
          ]
        }
      })
      .exec();

    // Filter out records where no medical conditions matched
    return medicalRecords.filter(record => record.medicalConditions.length > 0);
  }

  public async findByMedicalConditionId(medicalConditionId: string): Promise<IMedicalRecordPersistence[]> {
    const medicalRecords = await MedicalRecord.find({
      medicalConditions: medicalConditionId
    }).populate('medicalConditions');

    return medicalRecords;
  }
}
