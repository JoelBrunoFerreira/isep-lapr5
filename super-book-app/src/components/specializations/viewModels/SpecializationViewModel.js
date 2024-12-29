import { useState } from 'react';
import {SpecializationMapper} from '../mappers/SpecializationMapper';


export function useSpecializationViewModel(service) {
    const [specializations, setSpecializations] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [editingSpecialization, setEditingSpecialization] = useState(null);

    const getSpecializations = async () => {
        try {
            const data = await service.getSpecializations();
            console.log("VM", data);
            setSpecializations(data.map((item) => SpecializationMapper.toModel(item, item._id)));
        } catch (error) {
            setErrorMessage('Failed to fetch allergies.');
            console.error(error);
        }
    };

    const addSpecialization = async (dto) => {
        try {
            console.log("VM: ", dto);
            const newSpecialization = await service.addSpecialization(dto);
            setSpecializations([...specializations, SpecializationMapper.toModel(newSpecialization, newSpecialization.id)]);
            setSuccessMessage('Specialization added successfully!');
        } catch (error) {
            setErrorMessage('Failed to add specialization.');
            console.error(error);
        }
    };

    const updateSpecialization = async (id, dto) => {
        try {
            const updatedSpecialization = await service.updateSpecialization(id, dto);
            setSpecializations(specializations.map(a => (a.id === id ? SpecializationMapper.toModel(updatedSpecialization, id) : a)));
            setSuccessMessage('Specialization updated successfully!');
            closeEditModal();
        } catch (error) {
            setErrorMessage('Failed to update specialization.');
            console.error(error);
        }
    };

    const deleteSpecialization = async (id) => {
        try {
            await service.deleteSpecialization(id);
            setSpecializations(specializations.filter(a => a.id !== id));
            setSuccessMessage('Specialization deleted successfully!');
        } catch (error) {
            setErrorMessage('Failed to delete specialization.');
            console.error(error);
        }
    };

    const openEditModal = (specialization) => {
        setEditingSpecialization(specialization);
    };

    const closeEditModal = () => {
        setEditingSpecialization(null);
    };

    const clearMessages = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };

    return {
        specializations,
        errorMessage,
        successMessage,
        editingSpecialization,
        getSpecializations,
        addSpecialization,
        updateSpecialization,
        deleteSpecialization,
        openEditModal,
        closeEditModal,
        clearMessages
    };
}
