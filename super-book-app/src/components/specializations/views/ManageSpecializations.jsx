import { useEffect, useState } from 'react';
import EditSpecializationModal from './EditSpecializationModal';

function ManageSpecializations({ viewModel }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredSpecializations, setFilteredSpecializations] = useState([]);

    useEffect(() => {
        viewModel.getSpecializations();
    }, []);

    useEffect(() => {
        setFilteredSpecializations(viewModel.specializations);
    }, [viewModel.specializations]);

    useEffect(() => {
        if (viewModel.errorMessage || viewModel.successMessage) {
            const timeout = setTimeout(() => {
                viewModel.clearMessages();
            }, 2000);

            return () => clearTimeout(timeout);
        }
    }, [viewModel.errorMessage, viewModel.successMessage]);

    const handleSearch = (event) => {
        const term = event.target.value.toLowerCase();
        setSearchTerm(term);

        const filtered = viewModel.specializations.filter((specialization) =>
            specialization.designation.toLowerCase().includes(term) ||
            specialization.specializationCode.toLowerCase().includes(term) ||
            specialization.description.toLowerCase().includes(term)
        );

        setFilteredSpecializations(filtered);
    };

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Manage Specializations</h1>
            {viewModel.errorMessage && <div className="alert alert-danger">{viewModel.errorMessage}</div>}
            {viewModel.successMessage && <div className="alert alert-success">{viewModel.successMessage}</div>}

            <div className="mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search specializations..."
                    value={searchTerm}
                    onChange={handleSearch}
                />
            </div>

            <div className="row">
                {filteredSpecializations.map((specialization) => (
                    <div className="col-md-4 mb-4" key={specialization.id}>
                        <div className="card h-100 d-flex flex-column">
                            <h4 className="card-header text-primary">{specialization.designation}</h4>
                            <div className="card-body flex-grow-1">
                                <p className="card-text"><strong>Code: </strong>{specialization.specializationCode}</p>
                                <p className="card-text"><strong>Designation: </strong>{specialization.designation}</p>
                                <p className="card-text"><strong>Description: </strong>{specialization.description}</p>
                            </div>
                            <div className="card-footer mt-auto d-flex justify-content-end">
                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() => viewModel.openEditModal(specialization)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => viewModel.deleteSpecialization(specialization.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {viewModel.editingSpecialization && (
                <EditSpecializationModal
                    specialization={viewModel.editingSpecialization}
                    onClose={viewModel.closeEditModal}
                    onSave={(dto) => viewModel.updateSpecialization(viewModel.editingSpecialization.id, dto)}
                />
            )}
        </div>
    );
}

export default ManageSpecializations;
