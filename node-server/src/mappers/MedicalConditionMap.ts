import IMedicalConditionDTO from '../dto/IMedicalConditionDTO';
import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';
import { MedicalCondition } from '../domain/medicalCondition';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { Mapper } from '../core/infra/Mapper';

import { Document, Model } from 'mongoose';

export default class MedicalConditionMap extends Mapper<MedicalCondition> {

  public static toDTO(medicalCondition: MedicalCondition): IMedicalConditionDTO & { id: string } {
    console.log("Mapper MC: ", medicalCondition.description);
    const result = {
      id: medicalCondition.id.toString(),
      medicalConditionCode: medicalCondition.medicalConditionCode,
      designation: medicalCondition.designation || "PROBLEM",
      description: medicalCondition.description,
      symptoms: medicalCondition.symptoms,
    }
    console.log("Mapper DTO: ", result);
    return result;
  }
  public static toDomain(raw: any | Model<IMedicalConditionPersistence & Document>): MedicalCondition {
    const medicalConditionOrError = MedicalCondition.create(
      {
        medicalConditionCode: raw.medicalConditionCode,
        designation: raw.designation,
        description: raw.description,
        symptoms: raw.symptoms,
      },
      new UniqueEntityID(raw._id.toString())
    );
    medicalConditionOrError.isFailure ? console.log(medicalConditionOrError.error) : '';
    return medicalConditionOrError.isSuccess ? medicalConditionOrError.getValue() : null;
  }

  public static toPersistence(medicalCondition: MedicalCondition): any {
    return {
      medicalConditionCode: medicalCondition.medicalConditionCode,
      designation: medicalCondition.designation,
      description: medicalCondition.description,
      symptoms: medicalCondition.symptoms,
    }
  }
}
