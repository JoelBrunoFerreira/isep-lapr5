// services/MedicalConditionService.js
import { MedicalConditionRepository } from "./MedicalConditionRepository";
import { MedicalConditionDTO } from "./MedicalConditionDTO";

const getAllMedicalConditions = async () => {
    try {
        return await MedicalConditionRepository.getAllMedicalConditions();
    } catch (error) {
        console.error("Service error:", error);
        throw error;
    }
};

const createMedicalCondition = async (medicalConditionData) => {
    const dto = new MedicalConditionDTO(
        medicalConditionData.medicalConditionCode,
        medicalConditionData.description,
        medicalConditionData.designation,
        medicalConditionData.symptoms
    );
    try {
        return await MedicalConditionRepository.createMedicalCondition(dto);
    } catch (error) {
        console.error("Service error:", error);
        throw error;
    }
};

const updateMedicalCondition = async (id, medicalConditionData) => {
    const dto = new MedicalConditionDTO(
        medicalConditionData.medicalConditionCode,
        medicalConditionData.description,
        medicalConditionData.designation,
        medicalConditionData.symptoms
    );
    try {
        return await MedicalConditionRepository.updateMedicalCondition(id, dto);
    } catch (error) {
        console.error("Service error:", error);
        throw error;
    }
};

const deleteMedicalCondition = async (id) => {
    try {
        return await MedicalConditionRepository.deleteMedicalCondition(id);
    } catch (error) {
        console.error("Service error:", error);
        throw error;
    }
};

export const MedicalConditionService = {
    getAllMedicalConditions,
    createMedicalCondition,
    updateMedicalCondition,
    deleteMedicalCondition,
};
