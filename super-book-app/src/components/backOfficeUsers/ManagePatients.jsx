import './backOfficeUsers.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import MedicalRecordModal from '../medicalRecord/views/MedicalRecordModal';
import MedicalRecordService from '../medicalRecord/services/MedicalRecordService';

function ManagePatients() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const apiNodeBase = import.meta.env.VITE_API_NODE_URL;
    const service = new MedicalRecordService(apiNodeBase);

    const [patients, setPatients] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [newPatient, setNewPatient] = useState({
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phoneNumber: '',
        email: '',
        emergencyContact: ''
    });
    const [editPatient, setEditPatient] = useState(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [filteredPatients, setFilteredPatients] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [selectedPatient, setSelectedPatient] = useState(null);
    const [showMedicalRecordModal, setShowMedicalRecordModal] = useState(false);


    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/patient`);
            setPatients(response.data);
        } catch (error) {
            console.error('Error on get patients:', error);
        }
    };

    const handleAddPatient = async (event) => {
        event.preventDefault();
        try {
            //console.log("Adding patient");
            const response = await axios.post(`${apiBaseUrl}/patient`, newPatient);
            //console.log("Patient added!");
            await fetchPatients();
            const medicalRecordNumber = response.data.medicalRecordNumber;
            
            console.log("ID:", medicalRecordNumber);

            const newMedicalRecord = {
                patientId: medicalRecordNumber,
                medicalConditions: [],
                allergies: [],
                notes: " "
            };
            //console.log("MR: ", newMedicalRecord);

            service.create(newMedicalRecord);

            setNewPatient({
                fullName: '',
                dateOfBirth: '',
                gender: '',
                phoneNumber: '',
                email: '',
                emergencyContact: ''
            });

        } catch (error) {
            console.error('Error on adding new patients:', error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPatient({ ...newPatient, [name]: value });
    };

    const openDeleteModal = (medicalRecordNumber) => {
        setSelectedPatient(medicalRecordNumber);
        setShowDeleteModal(true);
    };

    const closeDeleteModal = () => {
        setShowDeleteModal(false);
        setSelectedPatient(null);
    };

    const handleDeletePatient = async () => {
        try {
            await axios.delete(`${apiBaseUrl}/patient/${selectedPatient}`);
            await fetchPatients();
            closeDeleteModal();
        } catch (error) {
            console.error('Error when trying to delete patients:', error);
        }
    };

    const handleEditClick = (patient) => {
        const combinedFullName = `${patient.firstName} ${patient.lastName}`;
        setEditPatient({ ...patient, fullName: combinedFullName });
        setIsEditModalOpen(true);
    };

    const handleCloseEditModal = () => {
        setEditPatient(null);
        setIsEditModalOpen(false);
    };

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        setEditPatient({ ...editPatient, [name]: value });
    };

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

        const filtered = patients.filter((patient) =>
            `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(query) || // Search by full name
            patient.email.toLowerCase().includes(query) ||                             // Search by email
            patient.medicalRecordNumber.toString().includes(query)                     // Search by medical record number
        );

        setFilteredPatients(filtered);
    };
    // PATCH changes to WebServer --> Persist data
    const handleEditPatientSubmit = async (event) => {
        event.preventDefault();

        const [firstName, ...lastNameParts] = editPatient.fullName.split(' ');
        const lastName = lastNameParts.join(' ');

        const updatedPatientData = {
            ...editPatient,
            firstName: firstName,
            lastName: lastName
        };

        const patchData = preparePatchData(
            patients.find(p => p.medicalRecordNumber === editPatient.medicalRecordNumber),
            updatedPatientData
        );

        if (Object.keys(patchData).length === 0) {
            alert("No changes detected");
            handleCloseEditModal();
            return;
        }

        try {
            await axios.patch(`${apiBaseUrl}/patient/${editPatient.medicalRecordNumber}`, patchData);
            await fetchPatients();
            handleCloseEditModal();
        } catch (error) {
            console.error('Error updating patients:', error);
        }
    };

    const handleMedicalRecordClick = (patient) => {
        const patientData = {
            fullName: patient.firstName ? `${patient.firstName} ${patient.lastName}` : patient.fullName,
            medicalRecordNumber: patient.medicalRecordNumber
        };
        setSelectedPatient(patientData);
        setShowMedicalRecordModal(true);
    };

    const closeMedicalRecordModal = () => {
        setShowMedicalRecordModal(false);
        setSelectedPatient(null);
    };

    return (
        <div className="container">
            <h1>Manage Patients Profile</h1>
            {/* Search Bar */}
            <div className="mt-4 mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name, email, or medical record number"
                    value={searchQuery}
                    onChange={handleSearchChange}
                />
            </div>
            {/* List Patients */}
            <h2 className="mt-4">Existing Patients</h2>
            <table className="table table-striped mt-3">
                <thead>
                    <tr>
                        <th>Medical Record Number</th>
                        <th>Full Name</th>
                        <th>Date of Birth</th>
                        <th>Gender</th>
                        <th>Phone Number</th>
                        <th>Email</th>
                        <th>Emergency Contact</th>
                        <th>Medical Record</th>
                        <th>Edit Profile</th>
                        <th>Delete Patient</th>
                    </tr>
                </thead>
                <tbody>
                    {(searchQuery ? filteredPatients : patients).map((patient) => (
                        <tr key={patient.medicalRecordNumber}>
                            <td>{patient.medicalRecordNumber}</td>
                            <td>{`${patient.firstName} ${patient.lastName}`}</td>
                            <td>{new Date(patient.dateOfBirth).toLocaleDateString()}</td>
                            <td>{patient.gender}</td>
                            <td>{patient.phoneNumber}</td>
                            <td>{patient.email}</td>
                            <td>{patient.emergencyContact}</td>
                            <td>
                                <i
                                    className="bi bi-clipboard2-pulse mr-icon"
                                    onClick={() => handleMedicalRecordClick(patient)}
                                    style={{ cursor: 'pointer' }}
                                ></i>
                            </td>
                            <td>
                                <i
                                    className="bi bi-pencil edit-icon"
                                    onClick={() => handleEditClick(patient)}
                                ></i>
                            </td>
                            <td>
                                <i
                                    className="bi bi-trash delete-icon"
                                    aria-label="Delete Patient"
                                    onClick={() => openDeleteModal(patient.medicalRecordNumber)}
                                ></i>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Add New Patient Form */}
            {!searchQuery && (
                <>
                    <h2 className="mt-4">Add New Patient Profile</h2>
                    <form onSubmit={handleAddPatient} className="mt-3">
                        <div className="row">
                            <div className="col-md-6 mb-3">
                                <label htmlFor="fullName">Full Name</label>
                                <input
                                    id="fullName"
                                    type="text"
                                    name="fullName"
                                    className="form-control"
                                    value={newPatient.fullName}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="dateOfBirth">Date of Birth</label>
                                <input
                                    id="dateOfBirth"
                                    type="date"
                                    name="dateOfBirth"
                                    className="form-control"
                                    value={newPatient.dateOfBirth}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="gender">Gender</label>
                                <select
                                    id="gender"
                                    name="gender"
                                    className="form-control"
                                    value={newPatient.gender}
                                    onChange={handleInputChange}
                                    required
                                >
                                    <option value="">Select Gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="phoneNumber">Phone Number</label>
                                <input
                                    id="phoneNumber"
                                    type="text"
                                    name="phoneNumber"
                                    className="form-control"
                                    value={newPatient.phoneNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="email">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={newPatient.email}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            <div className="col-md-6 mb-3">
                                <label htmlFor="emergencyContact">Emergency Contact</label>
                                <input
                                    id="emergencyContact"
                                    type="text"
                                    name="emergencyContact"
                                    className="form-control"
                                    value={newPatient.emergencyContact}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary mb-5">Add Patient</button>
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
                                <p>Are you sure you want to delete this Patient profile?</p>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={closeDeleteModal}>
                                    Cancel
                                </button>
                                <button type="button" aria-label="Confirm Delete" className="btn btn-danger" onClick={handleDeletePatient}>
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Modal to Edit patients */}
            {isEditModalOpen && editPatient && (
                <div className="modal show" style={{ display: 'block' }}>
                    <div className="modal-dialog">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Patient</h5>
                                <button type="button" className="btn-close" onClick={handleCloseEditModal}></button>
                            </div>
                            <form onSubmit={handleEditPatientSubmit}>
                                <div className="modal-body">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="fullName"
                                        className="form-control"
                                        value={editPatient.fullName}
                                        onChange={handleEditInputChange}
                                        required
                                    />
                                    <label>Date of Birth</label>
                                    <input
                                        type="date"
                                        name="dateOfBirth"
                                        className="form-control"
                                        value={editPatient.dateOfBirth}
                                        onChange={handleEditInputChange}
                                    />
                                    <label>Gender</label>
                                    <select
                                        name="gender"
                                        className="form-control"
                                        value={editPatient.gender}
                                        onChange={handleEditInputChange}
                                        required
                                    >
                                        <option value="">Select Gender</option>
                                        <option value="Male">Male</option>
                                        <option value="Female">Female</option>
                                    </select>
                                    <label>Phone Number</label>
                                    <input
                                        type="text"
                                        name="phoneNumber"
                                        className="form-control"
                                        value={editPatient.phoneNumber}
                                        onChange={handleEditInputChange}
                                        required
                                    />
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        className="form-control"
                                        value={editPatient.email}
                                        onChange={handleEditInputChange}
                                        required
                                    />
                                    <label>Emergency Contact</label>
                                    <input
                                        type="text"
                                        name="emergencyContact"
                                        className="form-control"
                                        value={editPatient.emergencyContact}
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

            {showMedicalRecordModal && selectedPatient && (
                <MedicalRecordModal
                    patient={selectedPatient}
                    onClose={closeMedicalRecordModal}
                    show={showMedicalRecordModal}
                />
            )}
        </div>
    );
}

export default ManagePatients;
