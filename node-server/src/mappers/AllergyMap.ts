import IAllergyDTO from '../dto/IAllergyDTO';
import { IAllergyPersistence } from '../dataschema/IAllergyPersistence';

export default class AllergyMap{
  public static toDTO(allergy: IAllergyPersistence): IAllergyDTO {
    return {
      allergyCode: allergy.allergyCode,
      designation: allergy.designation,
      description: allergy.description,
    };
  }

  public static toPersistence(allergyDTO: IAllergyDTO): IAllergyPersistence {
    return {
      _id: '',
      allergyCode: allergyDTO.allergyCode,
      designation: allergyDTO.designation,
      description: allergyDTO.description,
    };
  }
}
