import { useEffect, useState } from "react";

function ManageOperationTypes() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [operationTypes, setOperationTypes] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [editData, setEditData] = useState({
        name: "",
        anaesthesiaPreparationDuration: 0,
        surgeryProcessDuration: 0,
        cleaningDuration: 0,
        requiredStaff: [],
    });

    useEffect(() => {
        fetch(`${apiBaseUrl}/operation/type`)
            .then(response => response.json())
            .then(data => setOperationTypes(data))
            .catch(error => console.error("Error when fetching data...", error));
    }, [apiBaseUrl]);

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

    const openEditModal = (id) => {
        const operationToEdit = operationTypes.find(op => op.id === id);
        if (operationToEdit) {
            setEditData({ ...operationToEdit });
            setSelectedId(id);
            setShowEditModal(true);
        }
    };

    const closeEditModal = () => {
        setShowEditModal(false);
        setEditData({
            name: "",
            anaesthesiaPreparationDuration: 0,
            surgeryProcessDuration: 0,
            cleaningDuration: 0,
            requiredStaff: [],
        });
        setSelectedId(null);
    };

    const handleEditChange = (field, value) => {
        setEditData(prev => ({
            ...prev,
            [field]: value,
        }));
    };

    const saveEdit = () => {
        fetch(`${apiBaseUrl}/operation/type/${selectedId}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(editData),
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to update operation type with ID: ${selectedId}`);
                }
                return response.headers.get("content-type")?.includes("application/json")
                    ? response.json()
                    : null;
            })
            .then(() => {
                setOperationTypes(prev =>
                    prev.map(op => (op.id === selectedId ? { ...op, ...editData } : op))
                );
                closeEditModal();
            })
            .catch(error => console.error("Error updating operation type:", error));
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
                                        onClick={() => openEditModal(operation.id)}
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
                                <h5 className="modal-title">Edit Operation Type</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={closeEditModal}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label className="form-label">Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.name}
                                        onChange={(e) => handleEditChange ("name", e.target.value)}
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Anesthesia Preparation Duration</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.anaesthesiaPreparationDuration}
                                        onChange={(e) =>
                                            handleEditChange ("anaesthesiaPreparationDuration", Number (e.target.value))
                                        }
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Surgery Process Duration</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.surgeryProcessDuration}
                                        onChange={(e) =>
                                            handleEditChange ("surgeryProcessDuration", Number (e.target.value))
                                        }
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Cleaning Duration</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={editData.cleaningDuration}
                                        onChange={(e) =>
                                            handleEditChange ("cleaningDuration", Number (e.target.value))
                                        }
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label">Required Staff</label>
                                    {editData.requiredStaff.map ((staff, index) => (
                                        <div key={index} className="mb-2">
                                            <div className="input-group mb-1">
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    placeholder="Role"
                                                    value={staff.role}
                                                    onChange={(e) =>
                                                        handleEditChange ("requiredStaff", editData.requiredStaff.map ((s, i) =>
                                                            i === index ? {...s, role: e.target.value} : s
                                                        ))
                                                    }
                                                />
                                                <input
                                                    type="number"
                                                    className="form-control"
                                                    placeholder="Quantity"
                                                    value={staff.quantity}
                                                    onChange={(e) =>
                                                        handleEditChange ("requiredStaff", editData.requiredStaff.map ((s, i) =>
                                                            i === index ? {...s, quantity: Number (e.target.value)} : s
                                                        ))
                                                    }
                                                />
                                                <button
                                                    className="btn btn-danger"
                                                    onClick={() =>
                                                        handleEditChange (
                                                            "requiredStaff",
                                                            editData.requiredStaff.filter ((_, i) => i !== index)
                                                        )
                                                    }
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                            <input
                                                type="text"
                                                className="form-control"
                                                placeholder="Required Phases (comma-separated)"
                                                value={staff.requiredPhases.join (", ")}
                                                onChange={(e) =>
                                                    handleEditChange ("requiredStaff", editData.requiredStaff.map ((s, i) =>
                                                        i === index
                                                            ? {
                                                                ...s,
                                                                requiredPhases: e.target.value.split (",").map ((phase) => phase.trim ())
                                                            }
                                                            : s
                                                    ))
                                                }
                                            />
                                        </div>
                                    ))}
                                    <button
                                        className="btn btn-success mt-2"
                                        onClick={() =>
                                            handleEditChange ("requiredStaff", [
                                                ...editData.requiredStaff,
                                                {role: "", quantity: 1, requiredPhases: []},
                                            ])
                                        }
                                    >
                                        Add Staff Member
                                    </button>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={closeEditModal}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={saveEdit}
                                >
                                    Save Changes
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
