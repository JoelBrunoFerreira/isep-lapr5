import ISpecializationDTO from '../dto/ISpecializationDTO';
import { ISpecializationPersistence } from '../dataschema/ISpecializationPersistence';
import { Specialization } from '../domain/specialization';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Mapper } from '../core/infra/Mapper';

import { Document, Model } from 'mongoose';
import { identity } from 'lodash';


export default class SpecializationMap extends Mapper<Specialization> {
  public static toDTO(specialization: Specialization): ISpecializationDTO & { _id: string } {
    const result = {
      _id: specialization.id.toString(),
      specializationCode: specialization.specializationCode,
      designation: specialization.designation,
      description: specialization.description,
    };
    return result;
  }

  public static toDomain(raw: any | Model<ISpecializationPersistence & Document>): Specialization {
 
    const specializationOrError = Specialization.create(
      {
        specializationCode: raw.specializationCode,
        designation: raw.designation,
        description: raw.description,
      },
      raw._id ? new UniqueEntityID(raw._id.toString()) : undefined
    );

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
