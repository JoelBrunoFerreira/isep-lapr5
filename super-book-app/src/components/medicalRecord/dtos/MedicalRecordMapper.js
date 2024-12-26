//TODO import { MedicalConditionModel } from "../models/MedicalConditionModel.js";
//TODO import { MedicalConditionDTO } from "./MedicalConditionDTO.js";

export default class MedicalRTecordMapper {
    static toModel(dto) {
        return new MedicalConditionModel(dto);
    }

    static toDTO(model) {
        return new MedicalConditionDTO(model);
    }
}