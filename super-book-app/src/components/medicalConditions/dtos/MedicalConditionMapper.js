import { MedicalConditionModel } from "../models/MedicalConditionModel.js";
import { MedicalConditionDTO } from "./MedicalConditionDTO.js";

export class MedicalConditionMapper {
    static toModel(dto) {
        return new MedicalConditionModel(dto);
    }

    static toDTO(model) {
        return new MedicalConditionDTO(model);
    }
}
