import { useState, useEffect } from 'react';
import { SurgeryTypeService } from '../surgeryTypes/SurgeryTypeService';
import axios from 'axios';

function ManageSurgeryRooms() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [formData, setFormData] = useState({
        surgeryTypeId: "",
        capacity: "",
        surgeryTypeDesignation: "",
        hasEquipment: true
    });

    const [errorMessage, setErrorMessage] = useState("");
    const [successMessage, setSuccessMessage] = useState("");
    const [surgeryRoomTypes, setSurgeryRoomTypes] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [surgeryRooms, setSurgeryRooms] = useState([]);

    useEffect(() => {
        loadSurgeryTypes();
    }, []);

    useEffect(() => {
        if (surgeryRoomTypes.length > 0) {
            loadSurgeryRooms();
        }
    }, [surgeryRoomTypes]);

    const loadSurgeryTypes = async () => {
        try {
            const types = await SurgeryTypeService.fetchSurgeryTypes();
            setSurgeryRoomTypes(types);
        } catch (error) {
            console.error('Error fetching surgery types:', error);
            setErrorMessage("Failed to fetch surgery types. Please try again.");
        }
    };

    const loadSurgeryRooms = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/room`);
            const roomsWithDesignations = response.data.map((room) => {
                const surgeryType = surgeryRoomTypes.find(type => type.surgeryTypeId === room.surgeryTypeId);
                return {
                    ...room,
                    surgeryTypeDesignation: surgeryType?.designation || "Unknown Type"
                };
            });
            setSurgeryRooms(roomsWithDesignations);
        } catch (error) {
            console.error('Error fetching surgery rooms:', error);
            setErrorMessage("Failed to fetch surgery rooms. Please try again.");
        }
    };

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
            hasEquipment: e.target.checked
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${apiBaseUrl}/room`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Error when trying to add surgery room.");
            }

            setSuccessMessage("Surgery room added successfully!");
            setErrorMessage("");
            setFormData({
                surgeryTypeId: "",
                capacity: "",
                hasEquipment: true
            });
            loadSurgeryRooms();
        } catch (error) {
            setErrorMessage(error.message);
            setSuccessMessage("");
        }
    };
    const handleDeleteRoom = async (roomNumberId) => {
        try {
            const response = await axios.delete(`${apiBaseUrl}/room/${roomNumberId}`);
            if (response.status === 204) {
                setSuccessMessage("Surgery room deleted successfully!");
                setErrorMessage("");
                loadSurgeryRooms();
            } else {
                throw new Error("Failed to delete surgery room.");
            }
        } catch (error) {
            console.error('Error deleting surgery room:', error);
            setErrorMessage("Failed to delete surgery room. Please try again.");
            setSuccessMessage("");
        }
    };

    return (
        <div className="container mt-4">
        
            {/* Display success or error messages */}
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}
            {/* List */}
            <h2 className="mt-4">Surgery Rooms</h2>
            <table className="table table-striped mt-3">
                <thead>
                    <tr>
                        <th>Surgery Type</th>
                        <th>Capacity</th>
                        <th>Equipment</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    {surgeryRooms.map((room) => (
                        <tr key={room.roomNumberId}>
                            <td>{room.surgeryTypeDesignation || "Unknown Type"}</td>
                            <td>{room.capacity}</td>
                            <td>{room.hasEquipment ? "Yes" : "No"}</td>
                            <td>{room.currentStatus || "Inactive"}</td>
                            <td>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDeleteRoom(room.roomNumberId)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>


            <h2 className="mb-4">Add Surgery Room</h2>

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="surgeryTypeId" className="form-label">Surgery Type</label>
                    <select
                        id="surgeryTypeId"
                        name="surgeryTypeId"
                        className="form-select"
                        value={formData.surgeryTypeId}
                        onChange={handleInputChange}
                        required
                    >
                        <option value="" disabled>Select a surgery type</option>
                        {surgeryRoomTypes.map((type) => (
                            <option key={type.surgeryTypeId} value={type.surgeryTypeId}>
                                {type.designation}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="capacity" className="form-label">Capacity</label>
                    <input
                        id="capacity"
                        type="number"
                        name="capacity"
                        className="form-control"
                        value={formData.capacity}
                        onChange={handleInputChange}
                        min="1"
                        required
                    />
                </div>

                <div className="mb-3 form-check">
                    <input
                        type="checkbox"
                        id="hasEquipment"
                        className="form-check-input"
                        checked={formData.hasEquipment}
                        onChange={handleCheckboxChange}
                    />
                    <label htmlFor="hasEquipment" className="form-check-label">Has Equipment</label>
                </div>

                <div className="mb-2 text-end">
                    <button type="submit" className="btn btn-success p-2">Create Room</button>
                </div>
            </form>
        </div>
    );
}

export default ManageSurgeryRooms;
