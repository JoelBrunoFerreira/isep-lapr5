import { Service, Inject } from 'typedi';
import { Document, Model } from "mongoose";

import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';

import IMedicalConditionRepo from '../services/IRepos/IMedicalConditionRepo';

import { MedicalCondition } from '../domain/medicalCondition';
import { MedicalConditionId } from '../domain/medicalConditionId';

import  MedicalConditionMap from '../mappers/MedicalConditionMap';


@Service()
export default class medicalConditionRepo implements IMedicalConditionRepo {
  private models: any;

  constructor(
    @Inject('medicalConditionSchema') private medicalConditionSchema: Model<IMedicalConditionPersistence & Document>,
  ) { }

  public async getAll(): Promise<MedicalCondition[]> {
    const medicalConditionDocs = await this.medicalConditionSchema.find();
    return medicalConditionDocs.map((doc)=> MedicalConditionMap.toDomain(doc));
  }

  public async getById(id: string): Promise<MedicalCondition | null> {

    const medicalCondition = await this.medicalConditionSchema.findById(id);

    if (!medicalCondition) {
      return null;
    }
    return MedicalConditionMap.toDomain(medicalCondition);
  }

  public async create(medicalCondition: IMedicalConditionPersistence): Promise<IMedicalConditionPersistence> {
    const createdMedicalCondition = await this.medicalConditionSchema.create(medicalCondition);
    return {
      _id: createdMedicalCondition._id.toString(),
      medicalConditionCode: createdMedicalCondition.medicalConditionCode,
      designation: createdMedicalCondition.designation,
      description: createdMedicalCondition.description,
      symptoms: createdMedicalCondition.symptoms,
    };
  }

  public async update(id: string, medicalCondition: Partial<IMedicalConditionPersistence>): Promise<IMedicalConditionPersistence | null> {
    try {
      const updatedMedicalCondition = await this.medicalConditionSchema.findByIdAndUpdate(
        id,
        medicalCondition,
        { new: true, runValidators: true }
      );

      if (!updatedMedicalCondition) {
        return null;
      }

      return {
        _id: updatedMedicalCondition._id.toString(),
        medicalConditionCode: updatedMedicalCondition.medicalConditionCode,
        designation: updatedMedicalCondition.designation,
        description: updatedMedicalCondition.description,
        symptoms: updatedMedicalCondition.symptoms,
      };
    } catch (error) {
      console.error(`Error updating medical condition with ID ${id}:`, error);
      throw new Error('Failed to update medical condition');
    }
  }


  public async delete(id: string): Promise<void> {
    const deletedMedicalCondition = await this.medicalConditionSchema.findByIdAndDelete(id);
    if (!deletedMedicalCondition) {
      throw new Error('Medical Condition not found');
    }
  }

}
