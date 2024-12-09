import { useState, useEffect } from 'react';
import { SurgeryTypeService } from './SurgeryTypeService';

function ManageSurgeryRoomTypes() {
    const [surgeryTypes, setSurgeryTypes] = useState([]);
    const [filteredSurgeryTypes, setFilteredSurgeryTypes] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [newSurgeryType, setNewSurgeryType] = useState({
        internalCode: '',
        designation: '',
        description: ''
    });
    const [editSurgeryType, setEditSurgeryType] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedSurgeryTypeId, setSelectedSurgeryTypeId] = useState(null);

    // Fetch surgery types on mount
    useEffect(() => {
        loadSurgeryTypes();
    }, []);

    const loadSurgeryTypes = async () => {
        try {
            const types = await SurgeryTypeService.fetchSurgeryTypes();
            setSurgeryTypes(types);
        } catch (error) {
            console.error('Error fetching surgery types:', error);
        }
    };

    const handleAddSurgeryType = async (e) => {
        e.preventDefault();
        try {
            await SurgeryTypeService.addSurgeryType(newSurgeryType);
            setNewSurgeryType({ internalCode: '', designation: '', description: '' });
            loadSurgeryTypes();
        } catch (error) {
            console.error('Error adding surgery type:', error);
        }
    };

    const handleEditSurgeryType = async (e) => {
        e.preventDefault();
        try {
            await SurgeryTypeService.editSurgeryType(
                editSurgeryType.surgeryTypeId,
                editSurgeryType
            );
            setIsEditModalOpen(false); // Close the modal
            loadSurgeryTypes(); // Refresh the list
        } catch (error) {
            console.error('Error editing surgery type:', error);
        }
    };
    const handleCloseEditModal = () => {
        setIsEditModalOpen(false);
        setEditSurgeryType(null); // Clear the edit state
    };
    const openEditModal = (surgeryType) => {
        setEditSurgeryType(surgeryType);
        setIsEditModalOpen(true);
    };
    const handleDeleteSurgeryType = async () => {
        try {
            await SurgeryTypeService.deleteSurgeryType(selectedSurgeryTypeId);
            setSelectedSurgeryTypeId(null);
            loadSurgeryTypes();
        } catch (error) {
            console.error('Error deleting surgery type:', error);
        }
    };

    const handleSearch = (e) => {
        const query = e.target.value.toLowerCase();
        setSearchQuery(query);
        setFilteredSurgeryTypes(
            surgeryTypes.filter(type =>
                type.internalCode.toLowerCase().includes(query) ||
                type.designation.toLowerCase().includes(query) ||
                type.description.toLowerCase().includes(query)
            )
        );
    };

    return (
        <div className="container">
            <h1>Manage Surgery Types</h1>

            {/* Search Bar */}
            <div className="mt-4 mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by internal code, designation or description"
                    value={searchQuery}
                    onChange={handleSearch}
                />
            </div>

            {/* List */}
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
                        <tr key={surgeryType.surgeryTypeId}>
                            <td>{surgeryType.internalCode}</td>
                            <td>{surgeryType.designation}</td>
                            <td>{surgeryType.description}</td>
                            <td>
                                <i
                                    className="bi bi-pencil edit-icon"
                                    onClick={() => openEditModal(surgeryType)}
                                ></i>
                            </td>
                            <td>
                                <i
                                    className="bi bi-trash delete-icon"
                                    aria-label="Delete SurgeryType"
                                    onClick={() => setSelectedSurgeryTypeId(surgeryType.surgeryTypeId)}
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
                                    onChange={(e) => setNewSurgeryType({ ...newSurgeryType, internalCode: e.target.value })}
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
                                    onChange={(e) => setNewSurgeryType({ ...newSurgeryType, designation: e.target.value })}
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
                                    onChange={(e) => setNewSurgeryType({ ...newSurgeryType, description: e.target.value })}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary mb-5">Add SurgeryType</button>
                    </form>
                </>
            )}

            {/* Modal to Edit surgeryTypes */}
            <div className={`modal ${isEditModalOpen ? 'show' : 'hide'}`} style={{ display: isEditModalOpen ? 'block' : 'none' }}>
                {isEditModalOpen && editSurgeryType && (
                    <div className="modal show" style={{ display: 'block' }}>
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Edit SurgeryType</h5>
                                    <button type="button" className="btn-close" onClick={handleCloseEditModal}></button>
                                </div>
                                <form onSubmit={handleEditSurgeryType}>
                                    <div className="modal-body">
                                        <label>Internal Code</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editSurgeryType.internalCode}
                                            onChange={(e) =>
                                                setEditSurgeryType({ ...editSurgeryType, internalCode: e.target.value })
                                            }
                                        />
                                        <label>Designation</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editSurgeryType.designation}
                                            onChange={(e) =>
                                                setEditSurgeryType({ ...editSurgeryType, designation: e.target.value })
                                            }
                                        />
                                        <label>Description</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            value={editSurgeryType.description}
                                            onChange={(e) =>
                                                setEditSurgeryType({ ...editSurgeryType, description: e.target.value })
                                            }
                                        />
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-secondary" onClick={handleCloseEditModal}>
                                            Close
                                        </button>
                                        <button type="submit" className="btn btn-primary">
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal to Confirm Deletion */}
            {selectedSurgeryTypeId && (
                <div className="modal show" style={{ display: 'block' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Confirm Delete</h5>
                                <button type="button" className="btn-close" onClick={handleDeleteSurgeryType}></button>
                            </div>
                            <div className="modal-body">
                                <p>Are you sure you want to delete this SurgeryType profile?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setSelectedSurgeryTypeId(null)}>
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
        </div>
    );
}

export default ManageSurgeryRoomTypes;
