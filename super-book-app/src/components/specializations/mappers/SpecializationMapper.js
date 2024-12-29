import { SpecializationDTO } from '../dtos/SpecializationDTO';
import { Specialization } from '../models/Specialization';

export class SpecializationMapper {
    static toDTO(specialization) {
        console.log("Mapper", specialization);
        const dto = new SpecializationDTO(specialization);
        console.log("Mapper DTO", dto);
        return dto;
    }

    static toModel(dto, id = null) {
        return new Specialization(id || dto._id, dto.specializationCode, dto.designation, dto.description);
    }
}