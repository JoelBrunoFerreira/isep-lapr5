// controllers/MedicalConditionController.js
import { MedicalConditionService } from "./MedicalConditionService";

const fetchMedicalConditions = async () => {
    return await MedicalConditionService.getAllMedicalConditions();
};

const addMedicalCondition = async (medicalConditionData) => {
    return await MedicalConditionService.createMedicalCondition(medicalConditionData);
};

const editMedicalCondition = async (id, medicalConditionData) => {
    return await MedicalConditionService.updateMedicalCondition(id, medicalConditionData);
};

const removeMedicalCondition = async (id) => {
    return await MedicalConditionService.deleteMedicalCondition(id);
};

export const MedicalConditionController = {
    fetchMedicalConditions,
    addMedicalCondition,
    editMedicalCondition,
    removeMedicalCondition,
};
