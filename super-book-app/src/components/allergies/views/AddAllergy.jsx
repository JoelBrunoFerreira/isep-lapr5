import {useEffect, useState} from 'react';
import { AllergyMapper } from '../mappers/AllergyMapper';

function AddAllergy({ viewModel }) {
    const [formData, setFormData] = useState({
        allergyCode: '',
        designation: '',
        description: ''
    });

    useEffect(() => {
        if (viewModel.errorMessage || viewModel.successMessage) {
            const timeout = setTimeout(() => {
                viewModel.clearMessages();
            }, 2000);

            return () => clearTimeout(timeout);
        }
    }, [viewModel.errorMessage, viewModel.successMessage]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dto = AllergyMapper.toDTO(formData);
        await viewModel.addAllergy(dto);
        setFormData({ allergyCode: '', designation: '', description: '' });
    };

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Add Allergy</h1>
            {viewModel.successMessage && <div className="alert alert-success">{viewModel.successMessage}</div>}
            {viewModel.errorMessage && <div className="alert alert-danger">{viewModel.errorMessage}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Allergy Code</label>
                    <input
                        type="text"
                        className="form-control"
                        name="allergyCode"
                        value={formData.allergyCode}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Designation</label>
                    <input
                        type="text"
                        className="form-control"
                        name="designation"
                        value={formData.designation}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label className="form-label">Description</label>
                    <textarea
                        className="form-control"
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