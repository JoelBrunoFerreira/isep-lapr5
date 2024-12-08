import { useState, useEffect } from 'react';
import axios from 'axios';

function ManageSurgeryRoomTypes() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [surgeryTypes, setSurgeryTypes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [newSurgeryType, setNewSurgeryType] = useState({
        internalCode: '',
        designation: '',
        description: ''
    });
    const [editSurgeryType, setEditSurgeryType] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [filteredSurgeryTypes, setFilteredSurgeryTypes] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedSurgeryType, setSelectedSurgeryType] = useState(null);

    useEffect(() => {
        fetchSurgeryTypes();
    }, []);

    const fetchSurgeryTypes = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/roomtype`);
            setSurgeryTypes(response.data);
        } catch (error) {
            console.error('Error on get surgeryTypes:', error);
        }
    };

    const handleAddSurgeryType = async (event) => {
        event.preventDefault();
        try {
            await axios.post(`${apiBaseUrl}/roomtype`, newSurgeryType);
            await fetchSurgeryTypes();
            setNewSurgeryType({
                internalCode: '',
                designation: '',
                description: ''
            });
        } catch (error) {
            console.error('Error on adding new surgeryTypes:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewSurgeryType({ ...newSurgeryType, [name]: value });
    };

    const openDeleteModal = (surgeryTypeId) => {
        setSelectedSurgeryType(surgeryTypeId);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setSelectedSurgeryType(null);
    };

    const handleDeleteSurgeryType = async () => {
        try {
            await axios.delete(`${apiBaseUrl}/roomtype/${selectedSurgeryType}`);
            await fetchSurgeryTypes();
            closeDeleteModal();
        } catch (error) {
            console.error('Error when trying to delete surgeryTypes:', error);
        }
    };

    const handleEditClick = (surgeryType) => {
        setEditSurgeryType({ ...surgeryType });
        setIsEditModalOpen(true);
    };

    const handleCloseEditModal = () => {
        setEditSurgeryType(null);
        setIsEditModalOpen(false);
    };

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        setEditSurgeryType({ ...editSurgeryType, [name]: value });
    };

    // Prepare data before PATCH --> Compare old state = original data with new state = new data
    const preparePatchData = (originalData, updatedData) => {
        const patchData = {};
        for (const key in updatedData) {
            if (originalData[key] !== updatedData[key]) {
                patchData[key] = updatedData[key];
            }
        }
        return patchData;
    };

    const handleSearchChange = (e) => {
        const query = e.target.value.toLowerCase();
        setSearchQuery(query);

        const filtered = surgeryTypes.filter((surgeryType) =>
            surgeryType.internalCode.toLowerCase().includes(searchQuery) ||
            surgeryType.designation.toLowerCase().includes(searchQuery) ||
            surgeryType.description.toLowerCase().includes(searchQuery)
        );

        setFilteredSurgeryTypes(filtered);
    };
    // PATCH changes to WebServer --> Persist data
    const handleEditSurgeryTypeSubmit = async (event) => {
        event.preventDefault();

        const updatedSurgeryTypeData = {
            ...editSurgeryType
        };

        const patchData = preparePatchData(
            surgeryTypes.find(p => p.surgeryTypeId === editSurgeryType.surgeryTypeId),
            updatedSurgeryTypeData
        );

        if (Object.keys(patchData).length === 0) {
            alert("No changes detected");
            handleCloseEditModal();
            return;
        }

        try {
            await axios.patch(`${apiBaseUrl}/roomtype/${editSurgeryType.surgeryTypeId}`, patchData);
            await fetchSurgeryTypes();
            handleCloseEditModal();
        } catch (error) {
            console.error('Error updating surgeryTypes:', error);
        }
    };

    return (
        <div className="container">
            <h1>Manage SurgeryTypes Profile</h1>
            {/* Search Bar */}
            <div className="mt-4 mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by internal code, designation or description"
                    value={searchQuery}
                    onChange={handleSearchChange}
                />
            </div>
            {/* List surgeryTypes */}
            <h2 className="mt-4">Existing Surgery Types</h2>
            <table className="table table-striped mt-3">
                <thead>
                    <tr>
                        <th>Internal Code</th>
                        <th>Designation</th>
                        <th>Description</th>
                    </tr>
                </thead>
                <tbody>
                    {(searchQuery ? filteredSurgeryTypes : surgeryTypes).map((surgeryType) => (
                        <tr key={surgeryType.internalCode}>
                            <td>{surgeryType.internalCode}</td>
                            <td>{surgeryType.designation}</td>
                            <td>{surgeryType.description}</td>
                            <td>
                                <i
                                    className="bi bi-pencil edit-icon"
                                    onClick={() => handleEditClick(surgeryType)}
                                ></i>
                            </td>
                            <td>
                                <i
                                    className="bi bi-trash delete-icon"
                                    aria-label="Delete SurgeryType"
                                    onClick={() => openDeleteModal(surgeryType.surgeryTypeId)}
                                ></i>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Add New SurgeryType Form */}
            {!searchQuery && (
                <>
                    <h2 className="mt-4">Add New SurgeryType Profile</h2>
                    <form onSubmit={handleAddSurgeryType} className="mt-3">
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="internalCode">Internal Code</label>
                                <input
                                    id="internalCode"
                                    type="text"
                                    name="internalCode"
                                    className="form-control"
                                    value={newSurgeryType.internalCode}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="designation">Designation</label>
                                <input
                                    id="designation"
                                    type="text"
                                    name="designation"
                                    className="form-control"
                                    value={newSurgeryType.designation}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="description">Description</label>
                                <input
                                    id="description"
                                    type="text"
                                    name="description"
                                    className="form-control"
                                    value={newSurgeryType.description}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary mb-5">Add SurgeryType</button>
                    </form>
                </>
            )}

            {/* Modal to Confirm Deletion */}
            {showDeleteModal && (
                <div className="modal show" style={{ display: 'block' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button type="button" className="btn-close" onClick={closeDeleteModal}></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this SurgeryType profile?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeDeleteModal}>
                                    Cancel
                                </button>
                                <button type="button" aria-label="Confirm Delete" className="btn btn-danger" onClick={handleDeleteSurgeryType}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal to Edit surgeryTypes */}
            {isEditModalOpen && editSurgeryType && (
                <div className="modal show" style={{ display: 'block' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit SurgeryType</h5>
                                <button type="button" className="btn-close" onClick={handleCloseEditModal}></button>
                            </div>
                            <form onSubmit={handleEditSurgeryTypeSubmit}>
                                <div className="modal-body">
                                    <label>Internal Code</label>
                                    <input
                                        type="text"
                                        name="internalCode"
                                        className="form-control"
                                        value={editSurgeryType.internalCode}
                                        onChange={handleEditInputChange}
                                        required
                                    />
                                    <label>Designation</label>
                                    <input
                                        type="text"
                                        name="designation"
                                        className="form-control"
                                        value={editSurgeryType.designation}
                                        onChange={handleEditInputChange}
                                    />
                                    <label>Description</label>
                                    <input
                                        type="text"
                                        name="description"
                                        className="form-control"
                                        value={editSurgeryType.description}
                                        onChange={handleEditInputChange}
                                        required
                                    />
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseEditModal}>Close</button>
                                    <button type="submit" className="btn btn-primary">Save Changes</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManageSurgeryRoomTypes;



