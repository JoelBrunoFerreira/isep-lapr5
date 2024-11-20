import { useState, useEffect } from "react";

function ManageOperationRequisition() {
    const [operations, setOperations] = useState([]);
    const [operationTypes, setOperationTypes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOperations = async () => {
            try {
                const response = await fetch("http://localhost:5212/api/v1/operation/request");
                if (!response.ok) {
                    console.log("Failed to fetch operation requests");
                }
                const data = await response.json();
                setOperations(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        const fetchOperationTypes = async () => {
            try {
                const response = await fetch("http://localhost:5212/api/v1/operation/type");
                if (!response.ok) {
                    console.log("Failed to fetch operation types");
                }
                const data = await response.json();
                setOperationTypes(data);
            } catch (err) {
                console.error("Error fetching operation types:", err.message);
            }
        };

        // Fetch both operations and operation types in parallel
        Promise.all([fetchOperations(), fetchOperationTypes()]);
    }, []);

    const handleEdit = (id) => {
        console.log(`Edit operation with ID: ${id}`);
    };

    const handleDelete = (id) => {
        console.log(`Delete operation with ID: ${id}`);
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

    // Helper to get operation type name by ID
    const getOperationTypeName = (id) => {
        const operationType = operationTypes.find((type) => type.id === id);
        return operationType ? operationType.name : "Unknown";
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">Manage Operations</h1>
            <div className="row">
                {operations.map((operation) => (
                    <div className="col-md-4 mb-4" key={operation.id}>
                        <div className="card h-100">
                            <div className="card-body">
                                <h5 className="card-title text-primary">Operation ID: {operation.id}</h5>
                                <p className="card-text"><strong>Patient ID:</strong> {operation.patientId}</p>
                                <p className="card-text"><strong>Doctor ID:</strong> {operation.doctorId}</p>
                                <p className="card-text"><strong>Operation Type:</strong> {getOperationTypeName(operation.operationTypeId)}</p>
                                <p className="card-text"><strong>Deadline:</strong> {new Date(operation.deadLineDate).toLocaleString()}</p>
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
                                        onClick={() => handleEdit(operation.id)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(operation.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ManageOperationRequisition;
