import { Service, Inject } from 'typedi';
import { Document, Model } from "mongoose";
import IAllergyRepo from '../services/IRepos/IAllergyRepo';
import { Allergy } from '../domain/allergy'
import { IAllergyPersistence } from '../dataschema/IAllergyPersistence';
import AllergyMap from "../mappers/AllergyMap";


@Service()
export default class AllergyRepo implements IAllergyRepo {
  private models: any;

  constructor(
    @Inject('allergySchema') private allergySchema: Model<IAllergyPersistence & Document>,
  ) {}

  public async getAll(): Promise<Allergy[]> {
    const allergies = await this.allergySchema.find();
    const domainAllergies = await Promise.all(
      allergies.map(async (rawAllergy) =>
        AllergyMap.toDomain(rawAllergy)
      )
    );
    return domainAllergies.filter((allergy) => allergy !== null);
  }

  public async getById(id: string): Promise<Allergy | null> {
    const allergy = await this.allergySchema.findById(id);
    if (!allergy) {
      throw new Error('Allergy not found');
    }
    return AllergyMap.toDomain(allergy);
  }

  public async create(allergy: Allergy): Promise<Allergy> {
    const persistenceAllergy = AllergyMap.toPersistence(allergy);
    const createdAllergy = await this.allergySchema.create(persistenceAllergy);
    return AllergyMap.toDomain(createdAllergy);
  }

  public async update(id: string, allergy: Partial<Allergy>): Promise<Allergy | null> {
    const persistenceAllergy = AllergyMap.toPersistence(allergy as Allergy); // Garante o formato correto
    const updatedAllergy = await this.allergySchema.findByIdAndUpdate(
      id, persistenceAllergy, { new: true }
    );

    if (!updatedAllergy) {
      throw new Error('Allergy not found');
    }

    return AllergyMap.toDomain(updatedAllergy);
  }

  public async delete(id: string): Promise<void> {
    const allergy = await this.allergySchema.findByIdAndDelete(id);
    if (!allergy) {
      throw new Error('Allergy not found');
    }
  }
}
