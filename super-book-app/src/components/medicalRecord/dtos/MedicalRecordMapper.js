import { MedicalRecordModel } from "../models/MedicalRecordModel.js";
import { MedicalRecordDTO } from "./MedicalRecordDTO.js";

export default class MedicalRTecordMapper {
    static toModel(dto) {
        return new MedicalRecordModel(dto);
    }

    static toDTO(model) {
        return new MedicalRecordDTO(model);
    }
}