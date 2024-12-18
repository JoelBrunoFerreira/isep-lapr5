import MedicalConditionDTO from "./MedicalConditionDTO.js";
import MedicalCondition from "./MedicalConditionModel.js";

const MedicalConditionMapper = {
  toModel(dto) {
    return new MedicalCondition(
      dto.id,
      dto.medicalConditionCode,
      dto.description,
      dto.designation,
      dto.symptoms
    );
  },

  toDTO(model) {
    return new MedicalConditionDTO({
      id: model.id,
      medicalConditionCode: model.medicalConditionCode,
      description: model.description,
      designation: model.designation,
      symptoms: model.symptoms,
    });
  },
};

export default MedicalConditionMapper;
