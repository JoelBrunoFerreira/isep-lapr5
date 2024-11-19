import './Users.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Modal, Button } from 'react-bootstrap';

function ManageAccounts() {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({
        email: '',
        role: '',
        password: '',
        isActive: true,
    });
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);
    const [newPassword, setNewPassword] = useState('');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const response = await axios.get('http://localhost:5212/api/v1/account');
            setUsers(response.data);
        } catch (error) {
            console.error("Error getting User:", error);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewUser((prevUser) => ({
            ...prevUser,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5212/api/v1/account/register-BackOfficeUser', newUser);
            fetchUsers();
            setNewUser({ email: '', role: '', password: '', isActive: true });
        } catch (error) {
            console.error("Error when adding new Backoffice User:", error);
        }
    };

    const handleDeleteUser = async (email) => {
        try {
            await axios.delete(`http://localhost:5212/api/v1/account/${email}`);
            fetchUsers();
        } catch (error) {
            console.error("Error deleting user:", error);
        }
    };

    const openPasswordModal = (user) => {
        setSelectedUser(user);
        setNewPassword('');
        setShowPasswordModal(true);
    };

    const handlePasswordUpdate = async () => {
        if (!selectedUser || !newPassword) return;

        try {
            await axios.patch('http://localhost:5212/api/v1/account/update-password', {
                email: selectedUser.email,
                newPassword,
            });
            //alert(`Password updated for ${selectedUser.email}`);
            setShowPasswordModal(false);
            setSelectedUser(null);
        } catch (error) {
            console.error("Error updating password:", error);
        }
    };

    const handleToggleStatus = async (email, isActive) => {
        try {
            await axios.put('http://localhost:5212/api/v1/account/update-state', {
                email,
                isActive,
            });
            fetchUsers();
        } catch (error) {
            console.error("Error updating user status:", error);
        }
    };

    return (
        <div className="container">
            <h1>Manage Users Accounts</h1>

            <div className="row">
                <div>
                    <BackOfficeUserList
                        users={users}
                        onDeleteUser={handleDeleteUser}
                        onPasswordUpdate={openPasswordModal}
                        onToggleStatus={handleToggleStatus}
                    />
                </div>
                <div className="col-md-6">
                    <AddBackOfficeUserForm
                        newUser={newUser}
                        onChange={handleInputChange}
                        onSubmit={handleSubmit}
                    />
                </div>
            </div>

            {/* Update password modal */}
            <Modal show={showPasswordModal} onHide={() => setShowPasswordModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Update Password</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <p>Enter a new password for {selectedUser?.email}</p>
                    <input
                        type="password"
                        className="form-control"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="New Password"
                        required
                    />
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowPasswordModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" onClick={handlePasswordUpdate}>
                        Update Password
                    </Button>
                </Modal.Footer>
            </Modal>
        </div>
    );
}

function BackOfficeUserList({ users, onDeleteUser, onPasswordUpdate, onToggleStatus }) {
    return (
        <div>
            <table className="table table-striped mt-3">
                <thead>
                <tr>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Change Status</th>
                    <th>Reset Password</th>
                    <th>Delete Account</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user, index) => (
                    <tr key={index}>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>{user.isActive ? 'Active' : 'Inactive'}</td>
                        <td>
                            <div className="form-check form-switch status-switch">
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    role="switch"
                                    id={`flexSwitchCheck${index}`}
                                    checked={user.isActive}
                                    onChange={() => onToggleStatus(user.email, !user.isActive)}
                                />
                                <label
                                    className="form-check-label"
                                    htmlFor={`flexSwitchCheck${index}`}
                                ></label>
                            </div>
                        </td>
                        <td>
                            <i
                                className="bi bi-key password-icon"
                                onClick={() => onPasswordUpdate(user)}
                            ></i>
                        </td>
                        <td>
                            <i
                                className="bi bi-trash delete-icon"
                                onClick={() => onDeleteUser(user.email)}
                            ></i>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}


function AddBackOfficeUserForm({ newUser, onChange, onSubmit }) {
    return (
        <div>
            <h2 className="mt-4">Add New Backoffice User</h2>
            <form onSubmit={onSubmit}>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={newUser.email}
                        onChange={onChange}
                        className="form-control"
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Role</label>
                    <select
                        name="role"
                        value={newUser.role}
                        onChange={onChange}
                        className="form-select"
                        required
                    >
                        <option value="">Select a role</option>
                        <option value="Admin">Admin</option>
                        <option value="Nurse">Nurse</option>
                        <option value="Doctor">Doctor</option>
                        <option value="Technician">Technician</option>
                    </select>
                </div>
                <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input
                        type="password"
                        name="password"
                        value={newUser.password}
                        onChange={onChange}
                        className="form-control"
                        required
                    />
                </div>
                <div className="form-check mb-3">
                    <input
                        type="checkbox"
                        name="isActive"
                        checked={newUser.isActive}
                        onChange={(e) => onChange({ target: { name: 'isActive', value: e.target.checked } })}
                        className="form-check-input"
                    />
                    <label className="form-check-label">Active</label>
                </div>
                <button type="submit" className="btn btn-primary">Add User</button>
            </form>
        </div>
    );
}

export default ManageAccounts;
