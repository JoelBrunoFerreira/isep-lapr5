import { Service, Inject } from 'typedi';
import { Document, Model } from "mongoose";
import ISpecializationRepo from '../services/IRepos/ISpecializationRepo';
import { Specialization } from '../domain/specialization'
import { ISpecializationPersistence } from '../dataschema/ISpecializationPersistence';
import SpecializationMap from "../mappers/SpecializationMap";
import specializationSchema from '../persistence/schemas/specializationSchema';

@Service()
export default class SpecializationRepo implements ISpecializationRepo {
  private models: any;

  constructor(
    @Inject('specializationSchema') private specializationSchema: Model<ISpecializationPersistence & Document>,
  ) { }

  public async getAll(): Promise<Specialization[]> {
    const specializations = await this.specializationSchema.find();
    const domainSpecializations = await Promise.all(
      specializations.map(async (rawSpecialization) =>
        SpecializationMap.toDomain(rawSpecialization)
      )
    );
    return domainSpecializations.filter((specialization) => specialization !== null);
  }

  public async getById(id: string): Promise<Specialization | null> {
    const specialization = await this.specializationSchema.findById(id);
    if (!specialization) {
      throw new Error('Specialization not found');
    }
    return SpecializationMap.toDomain(specialization);
  }

  public async create(specialization: Specialization): Promise<Specialization> {
    const persistenceSpecialization = SpecializationMap.toPersistence(specialization);
    const createdSpecialization = await this.specializationSchema.create(persistenceSpecialization);
    return SpecializationMap.toDomain(createdSpecialization);
  }

  public async update(id: string, specialization: Partial<Specialization>): Promise<Specialization | null> {
    const persistenceSpecialization = SpecializationMap.toPersistence(specialization as Specialization);
    const updatedSpecialization = await this.specializationSchema.findByIdAndUpdate(
      id, persistenceSpecialization, { new: true }
    );

    if (!updatedSpecialization) {
      throw new Error('Specialization not found');
    }

    return SpecializationMap.toDomain(updatedSpecialization);
  }

  public async delete(id: string): Promise<void> {
    const specialization = await this.specializationSchema.findByIdAndDelete(id);
    if (!specialization) {
      throw new Error('Specialization not found');
    }
  }

  public async findByCode(specializationCode: string): Promise<Specialization | null> {
    const specialization = await specializationSchema.findOne({ specializationCode });
    if (!specialization) return null;
    return SpecializationMap.toDomain(specialization);
  }

  public async search(query: string): Promise<Specialization[]> {
    const specializations = await this.specializationSchema.find({
      $or: [
        { specializationCode: { $regex: query, $options: 'i' } },
        { designation: { $regex: query, $options: 'i' } }
      ]
    }).exec();

    return specializations.map((sp) => SpecializationMap.toDomain(sp));
  }

}
