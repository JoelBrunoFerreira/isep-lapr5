import { useState, useEffect } from "react";
import AddOperationModal from "../appointments/views/AddAppointmentModal.jsx"
import { AppointmentService } from "../appointments/services/AppointmentService.js";
import { useAppointmentViewModel } from "../appointments/viewModels/AppointmentViewModel.js";

function ManageOperationRequisition() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const apiNode = import.meta.env.VITE_API_NODE_URL;
    const appointmentService = new AppointmentService(apiNode);
    const appointmentViewModel = useAppointmentViewModel(appointmentService);

    const [operations, setOperations] = useState([]);
    const [operationTypes, setOperationTypes] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [showBookModal, setBookModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [currentOperation, setCurrentOperation] = useState(null);
    const [editDeadlineDate, setEditDeadlineDate] = useState("");
    const [editPriority, setEditPriority] = useState(1);
    const [editStatus, setEditStatus] = useState(false);

    const [showWarningModal, setShowWarningModal] = useState(false);
    const [warningMessage, setWarningMessage] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const operationsResponse = await fetch(
                    `${apiBaseUrl}/operation/request`
                );
                if (!operationsResponse.ok) {
                    console.log("Failed to fetch operation requests");
                }
                const operationsData = await operationsResponse.json();

                const typesResponse = await fetch(
                    `${apiBaseUrl}/operation/type`
                );
                if (!typesResponse.ok) {
                    console.log("Failed to fetch operation types");
                }
                const typesData = await typesResponse.json();

                const typesMap = typesData.reduce((acc, type) => {
                    acc[type.id] = type.name;
                    return acc;
                }, {});

                setOperations(operationsData);
                setOperationTypes(typesMap);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [apiBaseUrl]);

    const handleEdit = (operation) => {
        setCurrentOperation(operation);
        setEditDeadlineDate(new Date(operation.deadLineDate).toISOString().slice(0, 16));
        setEditPriority(operation.priority);
        setEditStatus(operation.status === 1);
        setShowEditModal(true);
    };

    const handleSaveEdit = async () => {
        if (!currentOperation) return;

        const requestBody = {
            deadLineDate: editDeadlineDate,
            priority: parseInt(editPriority),
            status: editStatus ? 1 : 0,
        };

        try {
            const response = await fetch(
                `${apiBaseUrl}/operation/request/${currentOperation.id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(requestBody),
                }
            );

            if (response.ok) {
                setShowEditModal(false);
                const updatedOperations = await fetch(
                    `${apiBaseUrl}/operation/request`
                ).then((res) => res.json());
                setOperations(updatedOperations);
            } else {
                console.error("Failed to update operation");
            }
        } catch (error) {
            console.error("Error while updating operation:", error.message);
        }
    };

    const handleDelete = async (id, status) => {
        if (status === 1) {
            setWarningMessage("Cannot delete an operation with Active status.");
            setShowWarningModal(true);
            return;
        }

        try {
            const response = await fetch(`${apiBaseUrl}/operation/request/${id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                const updatedOperations = await fetch(
                    `${apiBaseUrl}/operation/request`
                ).then((res) => res.json());
                setOperations(updatedOperations);
            } else {
                console.error("Failed to delete operation");
            }
        } catch (error) {
            console.error("Error while deleting operation:", error.message);
        }
    };

    const handleBook = () => {
        setBookModal(true);
    }
    const handleCloseModal = () => {
        setBookModal(false);
    };


    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (error) {
        return <div className="text-center text-danger mt-5">{error}</div>;
    }

    if (operations.length === 0) {
        return <div className="text-center mt-5">No operation requests found.</div>;
    }

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4 text-secondary">Operations Requisitions Available</h1>
            <div className="row">
                {operations.map((operation) => (
                    <div className="col-md-4 mb-4" key={operation.id}>
                        <div className="card h-100">
                            <div className="card-header">
                                <h4 className="card-title text-primary">Operation ID: {operation.id}</h4>
                            </div>
                            <div className="card-body">
                                <p className="card-text"><strong>Patient ID: </strong> {operation.patientId}</p>
                                <p className="card-text"><strong>Doctor ID: </strong> {operation.doctorId}</p>
                                <p className="card-text">
                                    <strong>Operation Type: </strong> {operationTypes[operation.operationTypeId] || "Unknown"}
                                </p>
                                <p className="card-text"><strong>Deadline: </strong> {new Date(operation.deadLineDate).toLocaleString()}</p>
                                <p className="card-text">
                                    <strong>Priority:</strong>{" "}
                                    {operation.priority === 1
                                        ? "High"
                                        : operation.priority === 2
                                            ? "Medium"
                                            : "Low"}
                                </p>
                                <p className="card-text">
                                    <strong>Status:</strong>{" "}
                                    <span
                                        className={
                                            operation.status === 1
                                                ? "text-success"
                                                : "text-danger"
                                        }
                                    >
                                        {operation.status === 1 ? "Active" : "Inactive"}
                                    </span>
                                </p>
                                <div className="d-flex justify-content-end">
                                    <button
                                        className="btn btn-warning me-2"
                                        onClick={() => handleEdit(operation)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-success me-2"
                                        onClick={() =>  handleBook(operation)}
                                    >
                                        Book
                                    </button>
                                    {showBookModal && (
                                        <AddOperationModal 
                                            requestId={operation.id} 
                                            viewModel={appointmentViewModel} 
                                            onClose={handleCloseModal} />
                                    )}
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(operation.id, operation.status)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Operation Request</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={() => setShowEditModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <div className="mb-3">
                                    <label htmlFor="editDeadlineDate" className="form-label">Deadline Date</label>
                                    <input
                                        type="datetime-local"
                                        id="editDeadlineDate"
                                        className="form-control"
                                        value={editDeadlineDate}
                                        onChange={(e) => setEditDeadlineDate(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="editPriority" className="form-label">Priority</label>
                                    <select
                                        id="editPriority"
                                        className="form-select"
                                        value={editPriority}
                                        onChange={(e) => setEditPriority(e.target.value)}
                                        required
                                    >
                                        <option value={1}>1 (High)</option>
                                        <option value={2}>2 (Medium)</option>
                                        <option value={3}>3 (Low)</option>
                                    </select>
                                </div>
                                <div className="mb-3">
                                    <label htmlFor="editStatus" className="form-label">Status</label>
                                    <select
                                        id="editStatus"
                                        className="form-select"
                                        value={editStatus}
                                        onChange={(e) => setEditStatus(e.target.value === "true")}
                                        required
                                    >
                                        <option value={true}>Active</option>
                                        <option value={false}>Inactive</option>
                                    </select>
                                </div>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowEditModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleSaveEdit}
                                >
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Warning Modal */}
            {showWarningModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title text-danger">Warning</h5>
                                <button
                                    type="button"
                                    className="btn-close"
                                    aria-label="Close"
                                    onClick={() => setShowWarningModal(false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <p>{warningMessage}</p>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowWarningModal(false)}
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManageOperationRequisition;
