import { Service, Inject } from 'typedi';
import { Document, Model } from "mongoose";
import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';
import IMedicalConditionRepo from '../services/IRepos/IMedicalConditionRepo';
import MedicalConditionSchema from '../persistence/schemas/medicalConditionSchema';
import { MedicalCondition } from '../domain/medicalCondition';
import MedicalConditionMap from '../mappers/MedicalConditionMap';


@Service()
export default class medicalConditionRepo implements IMedicalConditionRepo {
  private models: any;

  constructor(
    @Inject('medicalConditionSchema') private medicalConditionSchema: Model<IMedicalConditionPersistence & Document>,
  ) { }

  public async getAll(): Promise<MedicalCondition[]> {
    const medicalConditionDocs = await MedicalConditionSchema.find();

    const medicalConditions = await Promise.all(
      medicalConditionDocs.map((doc) => MedicalConditionMap.toDomain(doc))
    );

    // Filter out nulls in case some documents fail to map to domain objects
    return medicalConditions.filter((condition) => condition !== null);
  }

  public async getById(id: string): Promise<MedicalCondition | null> {

    const medicalCondition = await MedicalConditionSchema.findById(id);

    if (!medicalCondition) {
      return null;
    }
    return await MedicalConditionMap.toDomain(medicalCondition);
  }

  public async create(medicalCondition: IMedicalConditionPersistence): Promise<IMedicalConditionPersistence> {
    const createdMedicalCondition = await MedicalConditionSchema.create(medicalCondition);
    return {
      _id: createdMedicalCondition._id.toString(),
      medicalConditionCode: createdMedicalCondition.medicalConditionCode,
      designation: createdMedicalCondition.designation,
      description: createdMedicalCondition.description,
      symptoms: createdMedicalCondition.symptoms,
    };
  }


  /*public async update(id: string, medicalCondition: Partial<IMedicalConditionPersistence>): Promise<IMedicalConditionPersistence | null> {
    const updatedMedicalCondition = await MedicalCondition.findByIdAndUpdate(id, medicalCondition, { new: true });
    if (!updatedMedicalCondition) return null;

    return {
      _id: updatedMedicalCondition._id.toString(),
      medicalConditionCode: updatedMedicalCondition.medicalConditionCode,
      designation: updatedMedicalCondition.designation,
      description: updatedMedicalCondition.description,
      symptoms: updatedMedicalCondition.symptoms,
    };
  }*/
  public async update(
    id: string,
    medicalCondition: Partial<IMedicalConditionPersistence>
  ): Promise<IMedicalConditionPersistence | null> {
    try {
      // Attempt to find and update the medical condition
      const updatedMedicalCondition = await MedicalConditionSchema.findByIdAndUpdate(
        id,
        medicalCondition,
        { new: true, runValidators: true } // Ensure we get the updated doc and run schema validations
      );

      // If not found, return null
      if (!updatedMedicalCondition) {
        return null;
      }

      // Map the result to IMedicalConditionPersistence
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
    const deletedMedicalCondition = await MedicalConditionSchema.findByIdAndDelete(id);
    if (!deletedMedicalCondition) {
      throw new Error('Medical Condition not found');
    }
  }

}
