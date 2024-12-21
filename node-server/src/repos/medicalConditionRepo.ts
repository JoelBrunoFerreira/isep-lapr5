import { Service, Inject } from 'typedi';
import { Document, Model } from "mongoose";

import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';

import IMedicalConditionRepo from '../services/IRepos/IMedicalConditionRepo';

import { MedicalCondition } from '../domain/medicalCondition';
import { MedicalConditionId } from '../domain/medicalConditionId';

import MedicalConditionMap from '../mappers/MedicalConditionMap';


@Service()
export default class medicalConditionRepo implements IMedicalConditionRepo {
  private models: any;

  constructor(
    @Inject('medicalConditionSchema') private medicalConditionSchema: Model<IMedicalConditionPersistence & Document>,
  ) { }

  public async getAll(): Promise<MedicalCondition[]> {
    const medicalConditionDocs = await this.medicalConditionSchema.find();
    return medicalConditionDocs.map((doc) => MedicalConditionMap.toDomain(doc));
  }

  public async getById(id: string): Promise<MedicalCondition | null> {

    const medicalCondition = await this.medicalConditionSchema.findById(id);

    if (!medicalCondition) {
      return null;
    }
    return MedicalConditionMap.toDomain(medicalCondition);
  }

  public async create(medicalCondition: MedicalCondition): Promise<MedicalCondition> {
    const medicalConditionP = MedicalConditionMap.toPersistence(medicalCondition);
    const createdMedicalCondition = await this.medicalConditionSchema.create(medicalConditionP);
    return MedicalConditionMap.toDomain(createdMedicalCondition); 
  }

  public async update(id: string, medicalCondition: Partial<MedicalCondition>): Promise<MedicalCondition | null> {
    try {
      const medicalConditionPersistence = MedicalConditionMap.toPersistence(medicalCondition);
      const validFields = Object.entries(medicalConditionPersistence)
        .filter(([_, value]) => value !== undefined)
        .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});

      const updatedMedicalCondition = await this.medicalConditionSchema.findByIdAndUpdate(
        id,
        validFields,
        { new: true, runValidators: true }
      );

      return MedicalConditionMap.toDomain(updatedMedicalCondition);
    } catch (error) {
      console.error(`Error updating medical condition with ID ${id}:`, {
        id,
        medicalCondition,
        error,
      });
      throw new Error('Failed to update medical condition');
    }
  }


  public async delete(id: string): Promise<void> {
    const deletedMedicalCondition = await this.medicalConditionSchema.findByIdAndDelete(id);
    if (!deletedMedicalCondition) {
      throw new Error('Medical Condition not found');
    }
  }

  public async search(query: string): Promise<IMedicalConditionPersistence[]> {
    const medicalConditions = await MedicalCondition.find({
      $or: [
        { medicalConditionCode: { $regex: query, $options: 'i' } },
        { designation: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    }).exec();
    
    return medicalConditions;
  }

}
