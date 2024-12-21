import { AllergyDTO } from '../dto/AllergyDTO';
import { Allergy } from '../models/Allergy';

export class AllergyMapper {
    static toDTO(allergy) {
        return new AllergyDTO(allergy.allergyCode, allergy.designation, allergy.description);
    }

    static toModel(dto, id = null) {
        return new Allergy(id || dto._id, dto.allergyCode, dto.designation, dto.description);
    }
}