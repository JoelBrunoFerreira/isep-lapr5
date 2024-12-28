import { useEffect, useState } from "react";
import SpecializationService from "../services/SpecializationService";

function SpecializationsViewModel() {
    const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;
    const service = new SpecializationService(apiBaseUrl);

    const [specializations, setSpecializations] = useState([]);
    const [filteredSpecializations, setFilteredSpecializations] = useState([]); // New state for filtered list
    const [searchQuery, setSearchQuery] = useState(""); // New state for search query
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [editData, setEditData] = useState({
        specializationCode: "",
        designation: "",
        description: "", 
    });
    const [newSpecialization, setNewSpecialization] = useState({
        specializationCode: "",
        designation: "",
        description: "",
    });

    useEffect(() => {
        service
            .getAll()
            .then((data) => {
                setSpecializations(data);
                setFilteredSpecializations(data); // Initialize filtered list
            })
            .catch(error => console.error("Error fetching specializations.", error));
    }, []);

    useEffect(() => {
        // Update filtered list when search query changes
        setFilteredSpecializations(
            specializations.filter(specialization =>
                specialization.specializationCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                specialization.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                specialization.description.toLowerCase().includes(searchQuery.toLowerCase())
            )
        );
    }, [searchQuery, specializations]);

    const handleSearchChange = (query) => {
        setSearchQuery(query); // Update search query
    };

    const openCreateModal = () => setShowCreateModal(true);

    const closeCreateModal = () => {
        setShowCreateModal(false);
        resetNewSpecialization();
    };

    const resetNewSpecialization = () => {
        setNewSpecialization({
            specializationCode: "",
            description: "",
            designation: "",
        });
    };

    const handleCreateChange = (field, value) => {
        setNewSpecialization(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const openModal = (id) => {
        setSelectedId(id);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedId(null);
    };

    const confirmDelete = () => {
        if (!selectedId) return;

        service
            .delete(selectedId)
            .then(() => {
                setSpecializations(prev => prev.filter(specialization => specialization.id !== selectedId));
                closeModal();
            })
            .catch(error => {
                console.error("Error deleting specialization:", error);
                closeModal();
            });
    };

    const openEditModal = (id) => {
        const specializationToEdit = specializations.find(specialization => specialization.id === id);
        if (specializationToEdit) {
            setEditData({ ...specializationToEdit });
            setSelectedId(id);
            setShowEditModal(true);
        }
    };

    const closeEditModal = () => {
        setShowEditModal(false);
        resetEditData();
        setSelectedId(null);
    };

    const resetEditData = () => {
        setEditData({
            specializationCode: "",
            description: "",
            designation: "",
        });
    };

    const handleEditChange = (field, value) => {
        setEditData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const saveEdit = () => {
        service
            .update(selectedId, editData)
            .then(updatedCondition => {
                setSpecializations(prev =>
                    prev.map(specialization =>
                        specialization.id === selectedId ? updatedCondition : specialization
                    )
                );
                closeEditModal();
            })
            .catch(error => console.error("Error updating specialization:", error));
    };

    const createSpecialization = () => {
        service
            .create(newSpecialization)
            .then(createdCondition => {
                setSpecializations(prev => [...prev, createdCondition]);
                closeCreateModal();
            })
            .catch(error => console.error("Error creating new specialization:", error));
    };

    return {
        specializations: filteredSpecializations, // Expose filtered list
        searchQuery,
        handleSearchChange,
        showModal,
        showEditModal,
        showCreateModal,
        selectedId,
        editData,
        newSpecialization,
        openCreateModal,
        handleCreateChange,
        openModal,
        confirmDelete,
        openEditModal,
        handleEditChange,
        saveEdit,
        createSpecialization,
        closeModal,
        closeCreateModal,
        closeEditModal,
    };
}

export default SpecializationsViewModel;
