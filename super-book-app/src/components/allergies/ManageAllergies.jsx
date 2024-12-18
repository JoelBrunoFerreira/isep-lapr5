import { useEffect, useState } from 'react';
import axios from 'axios';
import { Modal, Button } from 'react-bootstrap';

function ManageAllergies() {
    const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;
    const [allergies, setAllergies] = useState([]);
    const [errorMessage, setErrorMessage] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [editAllergy, setEditAllergy] = useState(null);
    const [showModal, setShowModal] = useState(false);

    const [editFormData, setEditFormData] = useState({
        allergyCode: '',
        designation: '',
        description: ''
    });

    useEffect(() => {
        const fetchAllergies = async () => {
            try {
                const response = await axios.get(`${apiBaseUrl}/allergies`);
                setAllergies(response.data);
            } catch (error) {
                setErrorMessage('Failed to fetch allergies. Please try again later.');
                console.log(error);
            }
        };

        fetchAllergies();
    }, [apiBaseUrl]);

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${apiBaseUrl}/allergies/${id}`);
            setAllergies(allergies.filter((allergy) => allergy.id !== id));
            setSuccessMessage('Allergy deleted successfully.');
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (error) {
            setErrorMessage('Failed to delete allergy. Please try again later.');
            console.log(error);
        }
    };

    const handleEditClick = (allergy) => {
        setEditAllergy(allergy.id);
        setEditFormData({
            allergyCode: allergy.allergyCode,
            designation: allergy.designation,
            description: allergy.description
        });
        setShowModal(true);
    };

    const handleEditSubmit = async () => {
        try {
            const response = await axios.put(`${apiBaseUrl}/allergies/${editAllergy}`, editFormData);
            setAllergies(allergies.map((allergy) => (allergy.id === editAllergy ? response.data : allergy)));
            setShowModal(false);
            setEditAllergy(null);
        } catch (error) {
            setErrorMessage('Failed to edit allergy. Please try again later.');
            console.log(error);
        }
    };

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setEditFormData({ ...editFormData, [name]: value });
    };

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Manage Allergies</h1>
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}
            <div className="row">
                {allergies.map((allergy) => (
                    <div className="col-md-4 mb-4" key={allergy.id}>
                        <div className="card h-100">
                            <h4 className="card-header text-primary">{allergy.designation}</h4>
                            <div className="card-body">
                                <h6 className="card-subtitle mb-2"><strong>Code: </strong>{allergy.allergyCode}</h6>
                                <p className="card-text"><strong>Description: </strong>{allergy.description}</p>
                                <div className="d-flex justify-content-end">
                                    <button
                                        className="btn btn-warning me-2"
                                        onClick={() => handleEditClick(allergy)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={() => handleDelete(allergy.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Allergy</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <form>
                        <div className="mb-3">
                            <label className="form-label">Allergy Code</label>
                            <input
                                type="text"
                                className="form-control"
                                name="allergyCode"
                                value={editFormData.allergyCode}
                                onChange={handleFormChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Designation</label>
                            <input
                                type="text"
                                className="form-control"
                                name="designation"
                                value={editFormData.designation}
                                onChange={handleFormChange}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Description</label>
                            <textarea
                                className="form-control"
                                name="description"
                                rows="3"
                                value={editFormData.description}
                                onChange={handleFormChange}
                                required
                            ></textarea>
                        </div>
                    </form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handleEditSubmit}>
                        Save Changes
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

export default ManageAllergies;
