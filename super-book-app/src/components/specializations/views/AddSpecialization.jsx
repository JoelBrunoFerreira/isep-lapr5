import {useEffect, useState} from 'react';
import { SpecializationMapper } from '../mappers/SpecializationMapper';

function AddSpecialization({ viewModel }) {
    const [formData, setFormData] = useState({
        specializationCode: '',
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
        console.log("VIEW", formData);
        const dto = SpecializationMapper.toDTO(formData);
        console.log("View", dto);
        await viewModel.addSpecialization(dto);
        setFormData({ specializationCode: '', designation: '', description: '' });
    };

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Add Specialization</h1>
            {viewModel.successMessage && <div className="alert alert-success">{viewModel.successMessage}</div>}
            {viewModel.errorMessage && <div className="alert alert-danger">{viewModel.errorMessage}</div>}
            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label className="form-label">Specialization Code</label>
                    <input
                        type="text"
                        className="form-control"
                        name="specializationCode"
                        value={formData.specializationCode}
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
                <button type="submit" className="btn btn-success">Add Specialization</button>
            </form>
        </div>
    );
}

export default AddSpecialization;