import IAllergyDTO from '../dto/IAllergyDTO';
import { IAllergyPersistence } from '../dataschema/IAllergyPersistence';
import { Allergy } from '../domain/allergy';
import { UniqueEntityID } from "../core/domain/UniqueEntityID";

export default class AllergyMap{
  public static toDTO(allergy: IAllergyPersistence): IAllergyDTO & { id: string }{
    return {
      id: allergy._id.toString(),
      allergyCode: allergy.allergyCode,
      designation: allergy.designation,
      description: allergy.description,
    };
  }

  public static async toDomain (raw: any): Promise<Allergy> {
    const allergyOrError = Allergy.create({
      allergyCode: raw.allergyCode,
      designation: raw.designation,
      description: raw.description,
    }, new UniqueEntityID(raw.allergyId))

    allergyOrError.isFailure ? console.log(allergyOrError.error) : '';

    return allergyOrError.isSuccess ? allergyOrError.getValue() : null;
  }

  public static toPersistence(allergyDTO: IAllergyDTO): IAllergyPersistence {
    return {
      allergyCode: allergyDTO.allergyCode,
      designation: allergyDTO.designation,
      description: allergyDTO.description,
    } as IAllergyPersistence;
  }
}
