import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthProvider.jsx";

function DeleteMyAccount() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const { userName } = useAuth();
    const [medicalRecordNumber, setMedicalRecordNumber] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [showModal, setShowModal] = useState(true);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/patient`);
                if (!response.ok) {
                    console.log("Error fetching user!");
                }
                const data = await response.json();
                const user = data.find((patient) => patient.email === userName);
                if (user) {
                    setMedicalRecordNumber(user.medicalRecordNumber);
                } else {
                    console.log("User not found!");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [apiBaseUrl, userName]);

    const handleDelete = async () => {
        if (!medicalRecordNumber || !userName) return;

        try {
            const response1 = await fetch(
                `${apiBaseUrl}/patient/${medicalRecordNumber}`,
                { method: "DELETE" }
            );

            if (!response1.ok) {
                console.log("Error deleting patients record.");
            }

            const response2 = await fetch(
                `${apiBaseUrl}/account/${userName}`,
                { method: "DELETE" }
            );

            if (!response2.ok) {
                console.log("Error deleting account.");
            }

            setSuccess(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setShowModal(false);
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (error) {
        return <div className="alert alert-danger mt-5">{error}</div>;
    }

    if (success) {
        return (
            <div className="alert alert-success mt-5">
                Your account was deleted successfully.
            </div>
        );
    }

    return (
        <div>
            {showModal && (
                <div
                    className="modal show d-block"
                    tabIndex="-1"
                    role="dialog"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
                >
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h2 className="modal-title text-warning">Warning</h2>
                            </div>
                            <div className="modal-body">
                                <h5>Are you sure you want to delete your account?</h5>
                                <h5>All the associated data will be lost!</h5>
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-danger"
                                    onClick={handleDelete}
                                >
                                    Confirm
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DeleteMyAccount;
