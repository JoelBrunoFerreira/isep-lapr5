import MedicalConditionMapper from "./MedicalConditionMapper.js";

const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;

const MedicalConditionService = {
  async fetchAllMedicalConditions() {
    const response = await fetch(`${apiBaseUrl}/medicalCondition`);
    const dtoList = await response.json();
    return dtoList.map((dto) => MedicalConditionMapper.toModel(dto));
  },

  async createMedicalCondition(medicalCondition) {
    const dto = MedicalConditionMapper.toDTO(medicalCondition);
    const response = await fetch(`${apiBaseUrl}/medicalCondition`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
    const createdDTO = await response.json();
    return MedicalConditionMapper.toModel(createdDTO);
  },

  async updateMedicalCondition(medicalCondition) {
    const dto = MedicalConditionMapper.toDTO(medicalCondition);
    await fetch(`${apiBaseUrl}/medicalCondition/${dto.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dto),
    });
  },

  async deleteMedicalCondition(id) {
    await fetch(`${apiBaseUrl}/medicalCondition/${id}`, {
      method: "DELETE",
    });
  },
};

export default MedicalConditionService;
