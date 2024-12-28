import IMedicalConditionDTO from '../dto/IMedicalConditionDTO';
import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';
import { MedicalCondition } from '../domain/medicalCondition';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Mapper } from '../core/infra/Mapper';

import { Document, Model } from 'mongoose';
import { identity } from 'lodash';

export default class MedicalConditionMap extends Mapper<MedicalCondition> {

  public static toDTO(medicalCondition: MedicalCondition): IMedicalConditionDTO & { id: string } {
    const result = {
      id: medicalCondition.id.toString(),
      medicalConditionCode: medicalCondition.medicalConditionCode,
      designation: medicalCondition.designation,
      description: medicalCondition.description,
      symptoms: medicalCondition.symptoms,
    };
    return result;
  }

  public static toDomain(raw: any | Model<IMedicalConditionPersistence & Document>, identity?: string): MedicalCondition {
    try {
      const uniqueId = new UniqueEntityID(raw._id ? raw._id.toString() : identity);
      const medicalConditionOrError = MedicalCondition.create(
        {
          medicalConditionCode: raw.medicalConditionCode,
          designation: raw.designation,
          description: raw.description,
          symptoms: raw.symptoms,
        },
        uniqueId
      );

      return medicalConditionOrError.getValue();
    } catch (error) {
      console.error('Unexpected error in toDomain:', error);
      return null;
    }
  }

  public static toPersistence(medicalCondition: Partial<MedicalCondition>): any {
    return {
      medicalConditionCode: medicalCondition.medicalConditionCode,
      designation: medicalCondition.designation,
      description: medicalCondition.description,
      symptoms: medicalCondition.symptoms,
    }
  }
}
