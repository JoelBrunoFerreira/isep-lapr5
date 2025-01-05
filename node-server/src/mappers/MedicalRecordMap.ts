import IMedicalRecordDTO from '../dto/IMedicalRecordDTO';
import { IMedicalRecordPersistence } from '../dataschema/IMedicalRecordPersistence';
import { MedicalRecord } from '../domain/medicalRecord';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";
import { IMedicalConditionPersistence } from '../dataschema/IMedicalConditionPersistence';
import { Types } from 'mongoose';
import { IAllergyPersistence } from '../dataschema/IAllergyPersistence';

export default class MedicalRecordMap {
  public static toDTO(medicalRecord: IMedicalRecordPersistence): IMedicalRecordDTO & { id: string } {

    return {
      id: medicalRecord._id.toString(),
      patientId: medicalRecord.patientId,
      notes: medicalRecord.notes,
      medicalConditions: medicalRecord.medicalConditions.map(condition => {
        if ('medicalConditionCode' in condition && 'designation' in condition) {
          const populatedCondition = condition as unknown as IMedicalConditionPersistence;
          return {
            id: populatedCondition._id.toString(),
            medicalConditionCode: populatedCondition.medicalConditionCode,
            designation: populatedCondition.designation,
            description: populatedCondition.description,
            symptoms: populatedCondition.symptoms
          };
        }
        return condition.toString();
      }),
      allergies: medicalRecord.allergies.map(allergy => {
        if ('allergyCode' in allergy && 'designation' in allergy) {
          const populatedAllergy = allergy as unknown as IAllergyPersistence;
          return {
            id: populatedAllergy._id.toString(),
            allergyCode: populatedAllergy.allergyCode,
            designation: populatedAllergy.designation,
            description: populatedAllergy.description
          };
        }
        return allergy.toString();
      })
    };
  }

  public static async toDomain(raw: any): Promise<MedicalRecord> {
    const medicalRecordOrError = MedicalRecord.create({
      patientId: raw.patientId,
      medicalConditions: raw.medicalConditions || [],
      allergies: raw.allergies || [],
      notes: raw.notes
    }, new UniqueEntityID(raw.medicalRecordId))

    medicalRecordOrError.isFailure ? console.log(medicalRecordOrError.error) : '';

    return medicalRecordOrError.isSuccess ? medicalRecordOrError.getValue() : null;
  }

  public static toPersistence(medicalRecordDTO: IMedicalRecordDTO): IMedicalRecordPersistence {
    return {
      _id: new Types.ObjectId(),
      patientId: medicalRecordDTO.patientId,
      medicalConditions: medicalRecordDTO.medicalConditions
        ? medicalRecordDTO.medicalConditions.map(mc =>
            typeof mc === 'string' ? new Types.ObjectId(mc) :
            mc instanceof Types.ObjectId ? mc :
            'id' in mc && isValidId(mc.id) ? new Types.ObjectId(mc.id) : new Types.ObjectId()  // Added the isValidId check here
          )
        : [],
      allergies: medicalRecordDTO.allergies
        ? medicalRecordDTO.allergies.map(a =>
            typeof a === 'string' ? new Types.ObjectId(a) :
            a instanceof Types.ObjectId ? a :
            'id' in a && isValidId(a.id) ? new Types.ObjectId(a.id) : new Types.ObjectId()  // Added the isValidId check here
          )
        : [],
      notes: medicalRecordDTO.notes
    } as IMedicalRecordPersistence;
  }
}
function isValidId(id: unknown): id is string | Types.ObjectId {
  return typeof id === 'string' || id instanceof Types.ObjectId;
}

