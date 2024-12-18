import React, { useState } from "react";
import useMedicalConditionViewModel from "./MedicalConditionViewModel.js";

const MedicalConditionView = () => {
    const {
        medicalConditions,
        error,
        addMedicalCondition,
        updateMedicalCondition,
        deleteMedicalCondition,
    } = useMedicalConditionViewModel();

    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedConditionId, setSelectedConditionId] = useState(null);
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

    // Modal Handlers
    const openCreateModal = () => setShowCreateModal(true);
    const closeCreateModal = () => setShowCreateModal(false);

    const openEditModal = (id) => {
        const condition = medicalConditions.find((cond) => cond.id === id);
        if (condition) setEditData({ ...condition });
        setSelectedConditionId(id);
        setShowEditModal(true);
    };
    const closeEditModal = () => setShowEditModal(false);

    const openModal = (id) => {
        setSelectedConditionId(id);
        setShowModal(true);
    };
    const closeModal = () => setShowModal(false);

    // CRUD Operations
    const confirmDelete = () => {
        if (selectedConditionId) deleteMedicalCondition(selectedConditionId);
        closeModal();
    };

    const saveEdit = () => {
        if (selectedConditionId) updateMedicalCondition({ id: selectedConditionId, ...editData });
        closeEditModal();
    };

    const createMedicalCondition = () => {
        addMedicalCondition(newMedicalCondition);
        closeCreateModal();
        setNewMedicalCondition({
            medicalConditionCode: "",
            designation: "",
            description: "",
            symptoms: "",
        });
    };

    // Input Handlers
    const handleEditChange = (field, value) => {
        setEditData((prev) => ({ ...prev, [field]: value }));
    };

    const handleCreateChange = (field, value) => {
        setNewMedicalCondition((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Medical Conditions</h2>
            <div className="mb-3 text-end">
                <button className="btn btn-success" onClick={openCreateModal}>
                    Add New Medical Condition
                </button>
            </div>
            <div className="row">
                {medicalConditions.length > 0 ? (
                    medicalConditions.map((medicalCondition) => (
                        <div className="col-md-4 mb-4" key={medicalCondition.id}>
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-title text-primary">{medicalCondition.medicalConditionCode}</h4>
                                    <p className="card-text">
                                        <strong>Designation: </strong>
                                        {medicalCondition.designation} <br />
                                        <strong>Description: </strong>
                                        {medicalCondition.description} <br />
                                        <strong>Symptoms: </strong>
                                        {medicalCondition.symptoms}
                                    </p>
                                    <div className="d-flex justify-content-end">
                                        <button
                                            className="btn btn-warning me-2"
                                            onClick={() => openEditModal(medicalCondition.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => openModal(medicalCondition.id)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center">
                        <p className="text-muted">No Medical Conditions available.</p>
                    </div>
                )}
            </div>

            {/* Delete Modal */}
            {showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!showModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button type="button" className="btn-close" aria-label="Close" onClick={closeModal}></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this Medical Condition?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeModal}>
                                    Cancel
                                </button>
                                <button type="button" className="btn btn-danger" onClick={confirmDelete}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {showEditModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!showEditModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Medical Condition</h5>
                                <button type="button" className="btn-close" aria-label="Close" onClick={closeEditModal}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Medical Condition Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.medicalConditionCode}
                                        onChange={(e) => handleEditChange("medicalConditionCode", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.designation}
                                        onChange={(e) => handleEditChange("designation", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.description}
                                        onChange={(e) => handleEditChange("description", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Symptoms</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.symptoms}
                                        onChange={(e) => handleEditChange("symptoms", e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeEditModal}>
                                    Cancel
                                </button>
                                <button type="button" className="btn btn-primary" onClick={saveEdit}>
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Modal */}
            {showCreateModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!showCreateModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Create New Medical Condition</h5>
                                <button type="button" className="btn-close" aria-label="Close" onClick={closeCreateModal}></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Medical Condition Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newMedicalCondition.medicalConditionCode}
                                        onChange={(e) => handleCreateChange("medicalConditionCode", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newMedicalCondition.designation}
                                        onChange={(e) => handleCreateChange("designation", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newMedicalCondition.description}
                                        onChange={(e) => handleCreateChange("description", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Symptoms</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={newMedicalCondition.symptoms}
                                        onChange={(e) => handleCreateChange("symptoms", e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeCreateModal}>
                                    Cancel
                                </button>
                                <button type="button" className="btn btn-success" onClick={createMedicalCondition}>
                                    Create
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {error && <div className="alert alert-danger mt-3">{error}</div>}
        </div>
    );
};

export default MedicalConditionView;
