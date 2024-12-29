import { useState } from 'react';
import { AppointmentMapper } from '../mappers/AppointmentMapper';

export function useAppointmentViewModel(service){
    const [appointments, setAppointments] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [editingAppointment, setEditingAppointment] = useState(null);

    const fetchAppointments = async () => {
        try{
            const data = await service.fetchAppointments();
            setAppointments(data.map((item) => AppointmentMapper.toModel(item, item._id)));
        }catch(error){
            setErrorMessage('Failed to fetch appointments.');
            console.error(error);
        }
    }

    const addAppointment = async (dto) => {
        try{
            const newAppointment = await service.addAppointment(dto);
            setAppointments([...appointments, AppointmentMapper.toModel(newAppointment, newAppointment.id)]);
            setSuccessMessage('Appointment added successfully!');
        }catch(error){
            setErrorMessage('Failed to add appointment.');
            console.error(error); 
        }
    }

    const updateAppointment = async (id, dto) => {
        try{
            const updatedAppointment = await service.updateAppointment(id, dto);
            setAppointments(appointments.map(a => (a.id === id ? AppointmentMapper.toModel(updatedAppointment, id) : a)));
            setSuccessMessage('Appointment updated successfully!');
            closeEditModal();
        }catch(error){
            closeEditModal();
            setErrorMessage('Failed to update appointment.');
            console.error(error); 
        }
    }

    const deleteAppointment = async (id) => {
        try{
            await service.deleteAppointment(id);
            setAppointments(appointments.filter(a => a.id !== id));
            setSuccessMessage('Appointment deleted successfully!');
        }catch{
            setErrorMessage('Failed to delete appointment.');
            console.error(error);
        }
    }

    const openEditModal = (appointment) => {
        setEditingAppointment(appointment);
    };

    const closeEditModal = () => {
        setEditingAppointment(null);
    };

    const clearMessages = () => {
        setErrorMessage('');
        setSuccessMessage('');
    };

    return{
        appointments,
        errorMessage,
        successMessage,
        editingAppointment,
        fetchAppointments,
        addAppointment,
        updateAppointment,
        deleteAppointment,
        openEditModal,
        closeEditModal,
        clearMessages
    };
}