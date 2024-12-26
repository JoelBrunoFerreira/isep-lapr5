import IAllergyDTO from '../dto/IAllergyDTO';
import { IAllergyPersistence } from '../dataschema/IAllergyPersistence';

export default class AllergyMap {
  public static toDTO(allergy: Allergy): IAllergyDTO {
    return {
      _id: allergy.id.toString(),
      allergyCode: allergy.allergyCode,
      designation: allergy.designation,
      description: allergy.description,
    };
  }

<<<<<<< HEAD
  public static toPersistence(allergyDTO: IAllergyDTO): IAllergyPersistence {
=======
  public static async toDomain(raw: any): Promise<Allergy> {
    const allergyOrError = Allergy.create(
      {
        allergyCode: raw.allergyCode,
        designation: raw.designation,
        description: raw.description,
      },
      raw._id ? new UniqueEntityID(raw._id.toString()) : undefined
    );

    allergyOrError.isFailure ? console.log(allergyOrError.error) : '';

    return allergyOrError.isSuccess ? allergyOrError.getValue() : null;
  }

  public static toPersistence(allergy: Allergy): IAllergyPersistence {
>>>>>>> origin/joel
    return {
      allergyCode: allergy.allergyCode,
      designation: allergy.designation,
      description: allergy.description,
    } as IAllergyPersistence;
  }
}
