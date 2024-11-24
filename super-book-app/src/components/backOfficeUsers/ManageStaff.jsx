import './backOfficeUsers.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

function ManageStaff() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [staffList, setStaffList] = useState([]);
    const [newStaff, setNewStaff] = useState({
        licenseNumberId: '',
        firstName: '',
        lastName: '',
        fullName: '',
        email: '',
        phoneNumber: '',
    });
    const [userExists, setUserExists] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [showEditModal, setShowEditModal] = useState(false);
    const [editStaff, setEditStaff] = useState(null);

    useEffect(() => {
        fetchStaffList();
    }, []);

    const fetchStaffList = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/staff`);
            setStaffList(response.data);
        } catch (error) {
            console.error("Error fetching staff list:", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewStaff((prevStaff) => ({
            ...prevStaff,
            [name]: value,
        }));
    };

    const checkUserExists = async () => {
        try {
            const response = await axios.get(`${apiBaseUrl}/account`);
            const userEmails = response.data.map(user => user.email);
            const exists = userEmails.includes(newStaff.email);
            setUserExists(exists);
            setErrorMessage(exists ? '' : 'User not found in the system. Please add the user first.');
        } catch (error) {
            console.error("Error checking user existence:", error);
            setErrorMessage("Error checking user existence.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!userExists) {
            setErrorMessage("Cannot add staff profile as the user does not exist.");
            return;
        }

        try {
            await axios.post(`${apiBaseUrl}/staff`, newStaff);
            fetchStaffList();
            setNewStaff({
                licenseNumberId: '',
                firstName: '',
                lastName: '',
                fullName: '',
                email: '',
                phoneNumber: ''
            });
            setUserExists(null);
            setErrorMessage('');
        } catch (error) {
            console.error("Error adding staff profile:", error);
            setErrorMessage("Failed to add staff profile.");
        }
    };

    const handleDeleteStaff = async (email) => {
        try {
            await axios.delete(`${apiBaseUrl}/staff/${email}`);
            fetchStaffList();
        } catch (error) {
            console.error("Error deleting staff profile:", error);
            setErrorMessage("Failed to delete staff profile.");
        }
    };

    const handleEditStaffProfile = (staff) => {
        setEditStaff(staff);
        setShowEditModal(true);
    };

    const handleUpdateStaff = async () => {
        try {
            await axios.patch(`${apiBaseUrl}/staff/${editStaff.email}`, editStaff);
            fetchStaffList();
            setShowEditModal(false);
            setEditStaff(null);
        } catch (error) {
            console.error("Error updating staff profile:", error);
            setErrorMessage("Failed to update staff profile.");
        }
    };

    const handleEditInputChange = (e) => {
        const { name, value } = e.target;
        setEditStaff((prevStaff) => ({
            ...prevStaff,
            [name]: value,
        }));
    };

    return (
        <div className="container">
            <h1>Manage Staff Profile</h1>

            {/* List all staff profiles in the hospital roster */}
            <h2 className="mt-4">Staff Profiles</h2>
            <table className="table table-striped mt-3">
                <thead>
                <tr>
                    <th>License Number</th>
                    <th>Full Name</th>
                    <th>Specialization</th>
                    <th>Email</th>
                    <th>Phone Number</th>
                    <th>Edit Profile</th>
                    <th>Delete Staff</th>
                </tr>
                </thead>
                <tbody>
                {staffList.map((staff) => (
                    <tr key={staff.staffId}>
                        <td>{staff.licenseNumberId}</td>
                        <td>{staff.fullName}</td>
                        <td>
                            {staff.specializations && staff.specializations.length > 0
                                ? staff.specializations.map(spec => spec.specializationTypes).join(', ')
                                : '--'}
                        </td>
                        <td>{staff.email}</td>
                        <td>{staff.phoneNumber}</td>
                        <td>
                            <i className="bi bi-pencil edit-icon"
                               aria-label="Edit Profile"
                               onClick={() => handleEditStaffProfile(staff)}
                            ></i>
                        </td>
                        <td>
                            <i
                                className="bi bi-trash delete-icon"
                                aria-label="Delete Profile"
                                onClick={() => handleDeleteStaff(staff.email)}
                            ></i>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {/* Form to add new Staff profile */}
            <h2 className="mt-4">Add New Staff Profile</h2>
            <form onSubmit={handleSubmit}>
                <div className="row">
                    <div className="col-md-6 mb-3">
                        <label htmlFor="email" className="form-label">Email</label>
                        <input
                            id="email"
                            type="email"
                            name="email"
                            value={newStaff.email}
                            onChange={handleInputChange}
                            onBlur={checkUserExists}
                            className="form-control"
                            required
                        />
                    </div>
                    {userExists === false && (
                        <div className="alert alert-danger">
                            {errorMessage}
                        </div>
                    )}
                    <div className="col-md-6 mb-3">
                        <label htmlFor="licenseNumberId" className="form-label">License Number</label>
                        <input
                            id="licenseNumberId"
                            type="text"
                            name="licenseNumberId"
                            value={newStaff.licenseNumberId}
                            onChange={handleInputChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="firstName" className="form-label">First Name</label>
                        <input
                            id="firstName"
                            type="text"
                            name="firstName"
                            value={newStaff.firstName}
                            onChange={handleInputChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="lastName" className="form-label">Last Name</label>
                        <input
                            id="lastName"
                            type="text"
                            name="lastName"
                            value={newStaff.lastName}
                            onChange={handleInputChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="fullName" className="form-label">Full Name</label>
                        <input
                            id="fullName"
                            type="text"
                            name="fullName"
                            value={newStaff.fullName}
                            onChange={handleInputChange}
                            className="form-control"
                            required
                        />
                    </div>
                    <div className="col-md-6 mb-3">
                        <label htmlFor="phoneNumber" className="form-label">Phone Number</label>
                        <input
                            id="phoneNumber"
                            type="tel"
                            name="phoneNumber"
                            value={newStaff.phoneNumber}
                            onChange={handleInputChange}
                            className="form-control"
                            required
                        />
                    </div>
                </div>
                <button type="submit" className="btn btn-primary" disabled={userExists === false}>
                    Add Staff
                </button>
            </form>

            {/* Edit Modal */}
            {showEditModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Staff Profile</h5>
                                <button type="button" className="btn-close" onClick={() => setShowEditModal(false)}></button>
                            </div>
                            <div className="modal-body">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">First Name</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={editStaff.firstName}
                                            onChange={handleEditInputChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Last Name</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={editStaff.lastName}
                                            onChange={handleEditInputChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            name="fullName"
                                            value={editStaff.fullName}
                                            onChange={handleEditInputChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">License Number</label>
                                        <input
                                            type="text"
                                            name="licenseNumberId"
                                            value={editStaff.licenseNumberId}
                                            onChange={handleEditInputChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            type="tel"
                                            name="phoneNumber"
                                            value={editStaff.phoneNumber}
                                            onChange={handleEditInputChange}
                                            className="form-control"
                                            required
                                        />
                                    </div>
                                </form>
                            </div>
                            <div className="modal-footer">
                                <button type="button" className="btn btn-secondary" onClick={() => setShowEditModal(false)}>Close</button>
                                <button type="button" className="btn btn-primary" onClick={handleUpdateStaff}>Save Changes</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ManageStaff;
