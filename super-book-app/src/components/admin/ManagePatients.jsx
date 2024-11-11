import './Admin.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

function ManagePatients() {
    const [patients, setPatients] = useState([]);
    const [newPatient, setNewPatient] = useState({
        fullName: '',
        dateOfBirth: '',
        gender: '',
        phoneNumber: '',
        email: '',
        emergencyContact: '',
        medicalRecord: ''
    });

    // Load patients on mounting the component
    useEffect(() => {
        fetchPatients();
    }, []);

    const fetchPatients = async () => {
        try {
            const response = await axios.get('http://localhost:5212/api/v1/patient');
            setPatients(response.data);
        } catch (error) {
            console.error('Error on get patients:', error);
        }
    };

    const handleAddPatient = async (event) => {
        event.preventDefault();
        try {
            await axios.post('http://localhost:5212/api/v1/patient', newPatient);
            await fetchPatients (); // --> Update patient list after adding a new one
            setNewPatient({
                fullName: '',
                dateOfBirth: '',
                gender: '',
                phoneNumber: '',
                email: '',
                emergencyContact: '',
                medicalRecord: ''
            });
        } catch (error) {
            console.error('Error on adding new patient:', error);
        }
    };

    // Update the state of the new patient
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewPatient({ ...newPatient, [name]: value });
    };

    // Delete patient by medical record number
    const handleDeletePatient = async (medicalRecordNumber) => {
        if (!window.confirm("Are you sure you want to delete this Patient profile?")) return;

        try {
            await axios.delete(`http://localhost:5212/api/v1/patient/${medicalRecordNumber}`);
            await fetchPatients (); // --> Update patient list after deleting a existing patient
        } catch (error) {
            console.error('Error when trying to delete patient:', error);
        }
    };

    return (
        <div className="container">
            <h1>Manage Patients Profile</h1>

            {/* List all Patients */}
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
                </tr>
                </thead>
                <tbody>
                {patients.map((patient) => (
                    <tr key={patient.medicalRecordNumber}>
                        <td>{patient.medicalRecordNumber}</td>
                        <td>{`${patient.firstName} ${patient.lastName}`}</td>
                        <td>{new Date (patient.dateOfBirth).toLocaleDateString ()}</td>
                        <td>{patient.gender}</td>
                        <td>{patient.phoneNumber}</td>
                        <td>{patient.email}</td>
                        <td>{patient.emergencyContact}</td>
                        <td>{patient.medicalRecord}</td>
                        <td>
                            <i className="bi bi-trash delete"
                                onClick={() => handleDeletePatient (patient.medicalRecordNumber)}>
                            </i>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Add New Patient Form */}
            <h2 className="mt-4">Add New Patient</h2>
            <form onSubmit={handleAddPatient} className="mt-3">
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label>Full Name</label>
                        <input
                            type="text"
                            name="fullName"
                            className="form-control"
                            value={newPatient.fullName}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Date of Birth</label>
                        <input
                            type="date"
                            name="dateOfBirth"
                            className="form-control"
                            value={newPatient.dateOfBirth}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Gender</label>
                        <select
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
                        <label>Phone Number</label>
                        <input
                            type="text"
                            name="phoneNumber"
                            className="form-control"
                            value={newPatient.phoneNumber}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            value={newPatient.email}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Emergency Contact</label>
                        <input
                            type="text"
                            name="emergencyContact"
                            className="form-control"
                            value={newPatient.emergencyContact}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label>Medical Record</label>
                        <input
                            type="text"
                            name="medicalRecord"
                            className="form-control"
                            value={newPatient.medicalRecord}
                            onChange={handleInputChange}
                            required
                        />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary mb-5">Add Patient</button>
            </form>
        </div>
    );
}

export default ManagePatients;
