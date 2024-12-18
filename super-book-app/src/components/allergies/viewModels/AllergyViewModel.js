import { useState } from 'react';
import { AllergyMapper } from '../mappers/AllergyMapper';

export function useAllergyViewModel(service) {
    const [allergies, setAllergies] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [editingAllergy, setEditingAllergy] = useState(null);

    const fetchAllergies = async () => {
        try {
            const data = await service.fetchAllergies();
            setAllergies(data.map(item => AllergyMapper.toModel(item, item.id)));
        } catch (error) {
            setErrorMessage('Failed to fetch allergies.');
            console.error(error);
        }
    };

    const addAllergy = async (dto) => {
        try {
            const newAllergy = await service.addAllergy(dto);
            setAllergies([...allergies, AllergyMapper.toModel(newAllergy, newAllergy.id)]);
            setSuccessMessage('Allergy added successfully!');
        } catch (error) {
            setErrorMessage('Failed to add allergy.');
            console.error(error);
        }
    };

    const updateAllergy = async (id, dto) => {
        try {
            const updatedAllergy = await service.updateAllergy(id, dto);
            setAllergies(allergies.map(a => (a.id === id ? AllergyMapper.toModel(updatedAllergy, id) : a)));
            setSuccessMessage('Allergy updated successfully!');
            closeEditModal(); // Fecha o modal após editar
        } catch (error) {
            setErrorMessage('Failed to update allergy.');
            console.error(error);
        }
    };

    const deleteAllergy = async (id) => {
        try {
            await service.deleteAllergy(id);
            setAllergies(allergies.filter(a => a.id !== id));
            setSuccessMessage('Allergy deleted successfully!');
        } catch (error) {
            setErrorMessage('Failed to delete allergy.');
            console.error(error);
        }
    };

    const openEditModal = (allergy) => {
        setEditingAllergy(allergy);
    };

    const closeEditModal = () => {
        setEditingAllergy(null);
    };

    const clearMessages = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };

    return {
        allergies,
        errorMessage,
        successMessage,
        editingAllergy,
        fetchAllergies,
        addAllergy,
        updateAllergy,
        deleteAllergy,
        openEditModal,
        closeEditModal,
        clearMessages
    };
}
