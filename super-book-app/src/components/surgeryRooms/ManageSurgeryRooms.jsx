import { useState, useEffect } from 'react';

function ManageSurgeryRooms() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [formData, setFormData] = useState({
        name: "",
        anaesthesiaPreparationDuration: "",
        surgeryProcessDuration: "",
        cleaningDuration: "",
        isActive: true,
        requiredStaff: [
            { role: "", quantity: 0, requiredPhases: "" },
        ],
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleCheckboxChange = (e) => {
        setFormData((prevData) => ({
            ...prevData,
            isActive: e.target.checked,
        }));
    };

    const handleStaffChange = (index, field, value) => {
        setFormData((prevData) => {
            const updatedStaff = [...prevData.requiredStaff];
            updatedStaff[index][field] = value;
            return { ...prevData, requiredStaff: updatedStaff };
        });
    };

    const handleAddStaff = () => {
        setFormData((prevData) => ({
            ...prevData,
            requiredStaff: [
                ...prevData.requiredStaff,
                { role: "", quantity: 0, requiredPhases: "" },
            ],
        }));
    };

    const handleRemoveStaff = (index) => {
        setFormData((prevData) => ({
            ...prevData,
            requiredStaff: prevData.requiredStaff.filter((_, i) => i !== index),
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const transformedData = {
            ...formData,
            requiredStaff: formData.requiredStaff.map((staff) => ({
                ...staff,
                requiredPhases: staff.requiredPhases
                    .split(",")
                    .map((phase) => phase.trim())
                    .filter((phase) => phase !== "" && !isNaN(phase))
                    .map((phase) => parseInt(phase, 10)),
            })),
        };

        fetch(`${apiBaseUrl}/operation/type`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(transformedData),
        })
            .then((response) => {
                if (!response.ok) {
                    throw new Error("Error when trying to add operation type");
                }
                return response.json();
            })
            .then(() => {
                setSuccessMessage("Operation type added successfully!");
                setErrorMessage("");
                // Reset form
                setFormData({
                    name: "",
                    anaesthesiaPreparationDuration: "",
                    surgeryProcessDuration: "",
                    cleaningDuration: "",
                    isActive: true,
                    requiredStaff: [{ role: "", quantity: 0, requiredPhases: "" }],
                });
            })
            .catch((error) => {
                setErrorMessage(error.message);
                setSuccessMessage("");
            });
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-4">Add Operation Type</h2>

            {/* Display success or error messages */}
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="name" className="form-label">Name</label>
                    <input
                        id="name"
                        type="text"
                        name="name"
                        className="form-control"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="anaesthesiaPreparationDuration" className="form-label">Anesthesia Preparation Duration (min)</label>
                    <input
                        id="anaesthesiaPreparationDuration"
                        type="number"
                        name="anaesthesiaPreparationDuration"
                        className="form-control"
                        value={formData.anaesthesiaPreparationDuration}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="surgeryProcessDuration" className="form-label">Surgery Process Duration (min)</label>
                    <input
                        id="surgeryProcessDuration"
                        type="number"
                        name="surgeryProcessDuration"
                        className="form-control"
                        value={formData.surgeryProcessDuration}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="cleaningDuration" className="form-label">Cleaning Duration (min)</label>
                    <input
                        id="cleaningDuration"
                        type="number"
                        name="cleaningDuration"
                        className="form-control"
                        value={formData.cleaningDuration}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                <div className="mb-3 form-check">
                    <input
                        type="checkbox"
                        id="isActive"
                        className="form-check-input"
                        checked={formData.isActive}
                        onChange={handleCheckboxChange}
                    />
                    <label htmlFor="isActive" className="form-check-label">Is Active</label>
                </div>

                <div>
                    <h5>Required Staff</h5>
                    {formData.requiredStaff.map ((staff, index) => (
                        <div key={index} className="border p-3 mb-3">
                            <div className="mb-2">
                                <label htmlFor="role" className="form-label">Role</label>
                                <input
                                    id="role"
                                    type="text"
                                    className="form-control"
                                    value={staff.role}
                                    onChange={(e) =>
                                        handleStaffChange (index, "role", e.target.value)
                                    }
                                    required
                                />
                            </div>
                            <div className="mb-2">
                                <label htmlFor="quantity" className="form-label">Quantity</label>
                                <input
                                    id="quantity"
                                    type="number"
                                    className="form-control"
                                    value={staff.quantity}
                                    onChange={(e) =>
                                        handleStaffChange (index, "quantity", parseInt (e.target.value, 10))
                                    }
                                    required
                                />
                            </div>
                            <div className="mb-2">
                                <label htmlFor="requiredPhases" className="form-label">Required Phases (comma-separated)</label>
                                <input
                                    id="requiredPhases"
                                    type="text"
                                    className="form-control"
                                    value={staff.requiredPhases}
                                    onChange={(e) =>
                                        handleStaffChange (index, "requiredPhases", e.target.value)
                                    }
                                    placeholder="Ex: 1, 2, 3"
                                />
                            </div>
                            <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => handleRemoveStaff (index)}
                            >
                                Remove Staff
                            </button>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={handleAddStaff}
                    >
                        Add Staff
                    </button>
                </div>

                <div className="mb-2 me-auto text-end">
                    <button type="submit" className="btn btn-success p-2">Add Operation Type</button>
                </div>
            </form>
        </div>
    );
}

export default ManageSurgeryRooms;
