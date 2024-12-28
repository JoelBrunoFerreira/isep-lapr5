import ISpecializationDTO from '../dto/ISpecializationDTO';
import { ISpecializationPersistence } from '../dataschema/ISpecializationPersistence';
import { Specialization } from '../domain/specialization';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export default class SpecializationMap {
  public static toDTO(specialization: Specialization): ISpecializationDTO {
    return {
      _id: specialization.id.toString(),
      specializationCode: specialization.specializationCode,
      designation: specialization.designation,
      description: specialization.description,
    };
  }

  public static async toDomain(raw: any): Promise<Specialization> {
    const specializationOrError = Specialization.create(
      {
        specializationCode: raw.specializationCode,
        designation: raw.designation,
        description: raw.description,
      },
      raw._id ? new UniqueEntityID(raw._id.toString()) : undefined
    );

    specializationOrError.isFailure ? console.log(specializationOrError.error) : '';

    return specializationOrError.isSuccess ? specializationOrError.getValue() : null;
  }

  public static toPersistence(specialization: Specialization): ISpecializationPersistence {
    return {
      specializationCode: specialization.specializationCode,
      designation: specialization.designation,
      description: specialization.description,
    } as ISpecializationPersistence;
  }
}
