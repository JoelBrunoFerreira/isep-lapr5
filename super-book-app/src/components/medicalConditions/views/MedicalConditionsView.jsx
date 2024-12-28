function MedicalConditionsView({ vm }) {

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Medical Conditions</h2>
            <div className="mb-3 text-end">
                <button
                    className="btn btn-success"
                    onClick={vm.openCreateModal}
                >
                    Add New Medical Condition
                </button>
            </div>
            <input
                type="text"
                className="form-control"
                placeholder="Search medical conditions..."
                value={vm.searchQuery}
                onChange={(e) => vm.handleSearchChange(e.target.value)}
            />
            
            <div className="row">
                {vm.medicalConditions.length > 0 ? (
                    vm.medicalConditions.map(medicalCondition => (
                        <div className="col-md-4 mb-4" key={medicalCondition.id}>
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-header text-primary">{medicalCondition.medicalConditionCode}</h4>
                                    <div className="card-body flex-grow-1">
                                        <p className="card-subtitle mb-2"><strong>Designation: </strong>{medicalCondition.designation}</p>
                                        <p className="card-text"><strong>Description: </strong>{medicalCondition.description}</p>
                                        <p className="card-subtitle mb-2"><strong>Symptoms: </strong>{medicalCondition.symptoms}</p>
                                    </div>
                                    <div className="card-footer mt-auto d-flex justify-content-end">
                                        <button
                                            className="btn btn-warning me-2"
                                            onClick={() => vm.openEditModal(medicalCondition.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => vm.openModal(medicalCondition.id)}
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
            {vm.showModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!vm.showModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={vm.closeModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this Medical Condition?</p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={vm.closeModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={vm.confirmDelete}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Modal */}
            {vm.showEditModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!vm.showEditModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Medical Condition</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={vm.closeEditModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Medical Condition Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.editData.medicalConditionCode}
                                        onChange={(e) => vm.handleEditChange("medicalConditionCode", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.editData.designation}
                                        onChange={(e) => vm.handleEditChange("designation", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.editData.description}
                                        onChange={(e) => vm.handleEditChange("description", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Symptoms</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.editData.symptoms}
                                        onChange={(e) => vm.handleEditChange("symptoms", e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={vm.closeEditModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={vm.saveEdit}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Create Modal */}
            {vm.showCreateModal && (
                <div
                    className="modal fade show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                    aria-hidden={!vm.showCreateModal}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Create New Medical Condition</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={vm.closeCreateModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Medical Condition Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newMedicalCondition.medicalConditionCode}
                                        onChange={(e) => vm.handleCreateChange("medicalConditionCode", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newMedicalCondition.designation}
                                        onChange={(e) => vm.handleCreateChange("designation", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newMedicalCondition.description}
                                        onChange={(e) => vm.handleCreateChange("description", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Symptoms</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newMedicalCondition.symptoms}
                                        onChange={(e) => vm.handleCreateChange("symptoms", e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={vm.closeCreateModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={vm.createMedicalCondition}
                                >
                                    Create
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MedicalConditionsView;
