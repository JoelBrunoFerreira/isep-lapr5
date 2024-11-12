import { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

function ManageAccounts() {
    const [users, setUsers] = useState([]);
    const [newUser, setNewUser] = useState({
        email: '',
        role: '',
        password: '',
        isActive: true,
    });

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

    return (
        <div className="container">
            <h1>Manage Accounts</h1>

            <div className="row">
                <div className="col-md-8">
                    <BackOfficeUserList users={users} />
                </div>
                <div className="col-md-4">
                    <AddBackOfficeUserForm
                        newUser={newUser}
                        onChange={handleInputChange}
                        onSubmit={handleSubmit}
                    />
                </div>
            </div>
        </div>
    );
}

function BackOfficeUserList({ users }) {
    return (
        <div>
            <h2 className="mt-4">Backoffice Users</h2>
            <table className="table table-striped mt-3">
                <thead>
                <tr>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                </tr>
                </thead>
                <tbody>
                {users.map((user, index) => (
                    <tr key={index}>
                        <td>{user.email}</td>
                        <td>{user.role}</td>
                        <td>{user.isActive ? 'Active' : 'Inactive'}</td>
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
            <h2>Add New Backoffice User</h2>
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
