function SpecializationsView({ vm }) {

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Specializations</h2>
            <div className="mb-3 text-end">
                <button
                    className="btn btn-success"
                    onClick={vm.openCreateModal}
                >
                    Add New Specialization
                </button>
            </div>
            <input
                type="text"
                className="form-control"
                placeholder="Search specializations..."
                value={vm.searchQuery}
                onChange={(e) => vm.handleSearchChange(e.target.value)}
            />
            
            <div className="row">
                {vm.specializations.length > 0 ? (
                    vm.specializations.map(specialization => (
                        <div className="col-md-4 mb-4" key={specialization.id}>
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="card-header text-primary">{specialization.specializationCode}</h4>
                                    <div className="card-body flex-grow-1">
                                        <p className="card-subtitle mb-2"><strong>Designation: </strong>{specialization.designation}</p>
                                        <p className="card-text"><strong>Description: </strong>{specialization.description}</p>
                                    </div>
                                    <div className="card-footer mt-auto d-flex justify-content-end">
                                        <button
                                            className="btn btn-warning me-2"
                                            onClick={() => vm.openEditModal(specialization.id)}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => vm.openModal(specialization.id)}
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
                        <p className="text-muted">No Specializations available.</p>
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
                                <p>Are you sure you want to delete this Specialization?</p>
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
                                <h5 className="modal-title">Edit Specialization</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={vm.closeEditModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Specialization Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.editData.specializationCode}
                                        onChange={(e) => vm.handleEditChange("specializationCode", e.target.value)}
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
                                <h5 className="modal-title">Create New Specialization</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={vm.closeCreateModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Specialization Code</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newSpecialization.specializationCode}
                                        onChange={(e) => vm.handleCreateChange("specializationCode", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Designation</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newSpecialization.designation}
                                        onChange={(e) => vm.handleCreateChange("designation", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Description</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={vm.newSpecialization.description}
                                        onChange={(e) => vm.handleCreateChange("description", e.target.value)}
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
                                    onClick={vm.createSpecialization}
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

export default SpecializationsView;
