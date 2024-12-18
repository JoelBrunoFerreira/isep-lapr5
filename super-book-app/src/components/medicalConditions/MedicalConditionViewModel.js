// MedicalConditionViewModel.js
import { useState, useEffect } from "react";
import MedicalConditionService from "./MedicalConditionService.js";

const useMedicalConditionViewModel = () => {
  const [medicalConditions, setMedicalConditions] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadMedicalConditions = async () => {
      try {
        const conditions = await MedicalConditionService.fetchAllMedicalConditions();
        setMedicalConditions(conditions);
      } catch (err) {
        setError(err.message);
      }
    };

    loadMedicalConditions();
  }, []);

  const addMedicalCondition = async (newCondition) => {
    try {
      const createdCondition = await MedicalConditionService.createMedicalCondition(newCondition);
      setMedicalConditions((prev) => [...prev, createdCondition]);
    } catch (err) {
      setError(err.message);
    }
  };

  const updateMedicalCondition = async (updatedCondition) => {
    try {
      await MedicalConditionService.updateMedicalCondition(updatedCondition);
      setMedicalConditions((prev) =>
        prev.map((condition) =>
          condition.id === updatedCondition.id ? updatedCondition : condition
        )
      );
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteMedicalCondition = async (id) => {
    try {
      await MedicalConditionService.deleteMedicalCondition(id);
      setMedicalConditions((prev) => prev.filter((condition) => condition.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return {
    medicalConditions,
    error,
    addMedicalCondition,
    updateMedicalCondition,
    deleteMedicalCondition,
  };
};

export default useMedicalConditionViewModel;
