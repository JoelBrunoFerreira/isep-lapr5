import { useEffect, useState } from "react";
import MedicalConditionService from "../services/MedicalConditionService";

function MedicalConditionsViewModel() {
    const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;
    const service = new MedicalConditionService(apiBaseUrl);

    const [medicalConditions, setMedicalConditions] = useState([]);
    const [filteredMedicalConditions, setFilteredMedicalConditions] = useState([]); // New state for filtered list
    const [searchQuery, setSearchQuery] = useState(""); // New state for search query
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [editData, setEditData] = useState({
        medicalConditionCode: "",
        designation: "",
        description: "",
        symptoms: "",
    });
    const [newMedicalCondition, setNewMedicalCondition] = useState({
        medicalConditionCode: "",
        designation: "",
        description: "",
        symptoms: "",
    });

    useEffect(() => {
        service
            .getAll()
            .then((data) => {
                setMedicalConditions(data);
                setFilteredMedicalConditions(data); // Initialize filtered list
            })
            .catch(error => console.error("Error fetching medical conditions.", error));
    }, []);

    useEffect(() => {
        // Update filtered list when search query changes
        setFilteredMedicalConditions(
            medicalConditions.filter(medicalCondition =>
                medicalCondition.medicalConditionCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                medicalCondition.designation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                medicalCondition.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                medicalCondition.symptoms.toLowerCase().includes(searchQuery.toLowerCase())
            )
        );
    }, [searchQuery, medicalConditions]);

    const handleSearchChange = (query) => {
        setSearchQuery(query); // Update search query
    };

    const openCreateModal = () => setShowCreateModal(true);

    const closeCreateModal = () => {
        setShowCreateModal(false);
        resetNewMedicalCondition();
    };

    const resetNewMedicalCondition = () => {
        setNewMedicalCondition({
            medicalConditionCode: "",
            description: "",
            designation: "",
            symptoms: "",
        });
    };

    const handleCreateChange = (field, value) => {
        setNewMedicalCondition(prev => ({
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
                setMedicalConditions(prev => prev.filter(medicalCondition => medicalCondition.id !== selectedId));
                closeModal();
            })
            .catch(error => {
                console.error("Error deleting medical condition:", error);
                closeModal();
            });
    };

    const openEditModal = (id) => {
        const medicalConditionToEdit = medicalConditions.find(medicalCondition => medicalCondition.id === id);
        if (medicalConditionToEdit) {
            setEditData({ ...medicalConditionToEdit });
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
            medicalConditionCode: "",
            description: "",
            designation: "",
            symptoms: "",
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
                setMedicalConditions(prev =>
                    prev.map(medicalCondition =>
                        medicalCondition.id === selectedId ? updatedCondition : medicalCondition
                    )
                );
                closeEditModal();
            })
            .catch(error => console.error("Error updating medical condition:", error));
    };

    const createMedicalCondition = () => {
        service
            .create(newMedicalCondition)
            .then(createdCondition => {
                setMedicalConditions(prev => [...prev, createdCondition]);
                closeCreateModal();
            })
            .catch(error => console.error("Error creating new medical condition:", error));
    };

    return {
        medicalConditions: filteredMedicalConditions, // Expose filtered list
        searchQuery,
        handleSearchChange,
        showModal,
        showEditModal,
        showCreateModal,
        selectedId,
        editData,
        newMedicalCondition,
        openCreateModal,
        handleCreateChange,
        openModal,
        confirmDelete,
        openEditModal,
        handleEditChange,
        saveEdit,
        createMedicalCondition,
        closeModal,
        closeCreateModal,
        closeEditModal,
    };
}

export default MedicalConditionsViewModel;
