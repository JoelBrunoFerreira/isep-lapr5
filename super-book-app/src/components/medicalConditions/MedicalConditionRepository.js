// repositories/MedicalConditionRepository.js
const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;

const getAllMedicalConditions = async () => {
    try {
        const response = await fetch(`${apiBaseUrl}/medicalCondition`);
        return await response.json();
    } catch (error) {
        console.error("Error when fetching medical conditions:", error);
        throw new Error("Failed to fetch medical conditions");
    }
};

const createMedicalCondition = async (medicalConditionDTO) => {
    try {
        const response = await fetch(`${apiBaseUrl}/medicalCondition`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(medicalConditionDTO),
        });
        if (!response.ok) throw new Error("Failed to create medical condition");
        return await response.json();
    } catch (error) {
        console.error("Error creating medical condition:", error);
        throw new Error("Failed to create medical condition");
    }
};

const updateMedicalCondition = async (id, medicalConditionDTO) => {
    try {
        const response = await fetch(`${apiBaseUrl}/medicalCondition/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(medicalConditionDTO),
        });
        if (!response.ok) throw new Error("Failed to update medical condition");
        return await response.json();
    } catch (error) {
        console.error("Error updating medical condition:", error);
        throw new Error("Failed to update medical condition");
    }
};

const deleteMedicalCondition = async (id) => {
    try {
        const response = await fetch(`${apiBaseUrl}/medicalCondition/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Failed to delete medical condition");
        return true;
    } catch (error) {
        console.error("Error deleting medical condition:", error);
        throw new Error("Failed to delete medical condition");
    }
};

export const MedicalConditionRepository = {
    getAllMedicalConditions,
    createMedicalCondition,
    updateMedicalCondition,
    deleteMedicalCondition,
};
