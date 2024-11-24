import { useState, useEffect } from "react";

function EditMyProfile({ userData, setUserData }) {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [formData, setFormData] = useState({
        fullName: `${userData.firstName} ${userData.lastName}`,
        dateOfBirth: userData.dateOfBirth,
        phoneNumber: userData.phoneNumber,
        email: userData.email,
        gender: userData.gender,
        emergencyContact: userData.emergencyContact,
        medicalRecord: userData.medicalRecordNumber,
    });
    const [message, setMessage] = useState(null);
    const [messageType, setMessageType] = useState("");

    useEffect(() => {
        const modalElement = document.getElementById("editProfileModal");
        const handleModalShow = () => {
            setMessage(null);
            setMessageType("");
        };

        modalElement.addEventListener("show.bs.modal", handleModalShow);

        return () => {
            modalElement.removeEventListener("show.bs.modal", handleModalShow);
        };
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage(null);
        try {
            const response = await fetch(
                `${apiBaseUrl}/patient/${formData.medicalRecord}`,
                {
                    method: "PATCH",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                }
            );

            if (!response.ok) {
                setMessage("Failed to update profile. Please try again.");
                setMessageType("error");
                return;
            }

            const updatedData = await response.json();

            setUserData((prevData) => ({
                ...prevData,
                ...updatedData,
            }));

            setMessage("StaffProfile updated successfully!");
            setMessageType("success");

            // eslint-disable-next-line no-undef
            const modalInstance = bootstrap.Modal.getInstance(
                document.getElementById("editProfileModal")
            );
            modalInstance.hide();
        } catch (error) {
            setMessage(`Error: ${error.message}`);
            setMessageType("error");
        }
    };

    return (
        <div
            className="modal fade"
            id="editProfileModal"
            tabIndex="-1"
            aria-labelledby="editProfileModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="editProfileModalLabel">
                            Edit Profile
                        </h5>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="modal"
                            aria-label="Close"
                        ></button>
                    </div>
                    <div className="modal-body">
                        {/* Feedback message */}
                        {message && (
                            <div
                                className={`alert ${
                                    messageType === "success"
                                        ? "alert-success"
                                        : "alert-danger"
                                }`}
                                role="alert"
                            >
                                {message}
                            </div>
                        )}
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label htmlFor="fullName" className="form-label">Full Name</label>
                                <input
                                    id="fullName"
                                    type="text"
                                    className="form-control"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="dateOfBirth" className="form-label">Date of Birth</label>
                                <input
                                    id="dateOfBirth"
                                    type="date"
                                    className="form-control"
                                    name="dateOfBirth"
                                    value={formData.dateOfBirth}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                                <input
                                    id="phoneNumber"
                                    type="tel"
                                    className="form-control"
                                    name="phoneNumber"
                                    value={formData.phoneNumber}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    className="form-control"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="gender" className="form-label">Gender</label>
                                <select
                                    id="gender"
                                    className="form-select"
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="emergencyContact" className="form-label">Emergency Contact</label>
                                <input
                                    id="emergencyContact"
                                    type="tel"
                                    className="form-control"
                                    name="emergencyContact"
                                    value={formData.emergencyContact}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <button type="submit" className="btn btn-primary">
                                Save Changes
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default EditMyProfile;
