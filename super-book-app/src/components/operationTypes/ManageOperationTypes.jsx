import { useEffect, useState } from "react";

function ManageOperationTypes() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [operationTypes, setOperationTypes] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    
    useEffect(() => {
        fetch(`${apiBaseUrl}/operation/type`)
            .then(response => response.json())
            .then(data => setOperationTypes(data))
            .catch(error => console.error("Error when fetching data...", error));
    }, []);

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

        fetch(`${apiBaseUrl}/operation/type/${selectedId}`, {
            method: "DELETE",
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to delete operation type with ID: ${selectedId}`);
                }
                setOperationTypes(prev => prev.filter(operation => operation.id !== selectedId));
            })
            .catch(error => console.error("Error deleting operation type:", error))
            .finally(() => {
                closeModal();
            });
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Manage Operation Types</h2>
            <div className="row">
                {operationTypes.map(operation => (
                    <div className="col-md-4 mb-4" key={operation.id}>
                        <div className="card">
                            <div className="card-body">
                                <h4 className="card-title text-primary">{operation.name}</h4>
                                <p className="card-text">
                                    <strong>Duration:</strong> <br />
                                    Anesthesia: {operation.anaesthesiaPreparationDuration} min <br />
                                    Surgery: {operation.surgeryProcessDuration} min <br />
                                    Cleaning: {operation.cleaningDuration} min
                                </p>
                                <div className="card-text">
                                    <strong>Staff Required:</strong>
                                    <ul>
                                        {operation.requiredStaff.map((staff, index) => (
                                            <li key={index}>
                                                {staff.role} (x{staff.quantity}) -
                                                Phases: {staff.requiredPhases.join(", ")}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button
                                        className="btn btn-warning me-2"
                                        onClick={() => console.log("Edit clicked for ID:", operation.id)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => openModal(operation.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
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
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={closeModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this operation type?</p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={confirmDelete}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManageOperationTypes;
