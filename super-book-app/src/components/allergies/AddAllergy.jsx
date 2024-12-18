import { useState } from 'react';
import axios from 'axios';

function AddAllergy() {
    const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;

    const [formData, setFormData] = useState({
        allergyCode: '',
        designation: '',
        description: ''
    });

    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const response = await axios.post(`${apiBaseUrl}/allergies`, formData);
            if (response.status === 200 || response.status === 201) {
                setSuccessMessage('Allergy added successfully!');
                setFormData({ allergyCode: '', designation: '', description: '' });
            }
        } catch (error) {
            setErrorMessage('Failed to add allergy. Please try again.');
            console.log(error);
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Add Allergy</h1>
            {successMessage && <div className="alert alert-success">{successMessage}</div>}
            {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="allergyCode" className="form-label">Allergy Code</label>
                    <input
                        type="text"
                        className="form-control"
                        id="allergyCode"
                        name="allergyCode"
                        value={formData.allergyCode}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="designation" className="form-label">Designation</label>
                    <input
                        type="text"
                        className="form-control"
                        id="designation"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="description" className="form-label">Description</label>
                    <textarea
                        className="form-control"
                        id="description"
                        name="description"
                        rows="3"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>
                <button type="submit" className="btn btn-success">Add Allergy</button>
            </form>
        </div>
    );
}

export default AddAllergy;
