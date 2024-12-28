import { SpecializationModel } from "../models/SpecializationModel.js";
import { SpecializationDTO } from "./SpecializationDTO.js";

export default class SpecializationMapper {
    static toModel(dto) {
        return new SpecializationModel(dto);
    }

    static toDTO(model) {
        return new SpecializationDTO(model);
    }
}
