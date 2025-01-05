import { useState, useEffect } from 'react';
import EditAllergyModal from './EditAllergyModal';

function ManageAllergies({ viewModel }) {
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        viewModel.fetchAllergies();
    }, []);

    useEffect(() => {
        if (viewModel.errorMessage || viewModel.successMessage) {
            const timeout = setTimeout(() => {
                viewModel.clearMessages();
            }, 2000);

            return () => clearTimeout(timeout);
        }
    }, [viewModel.errorMessage, viewModel.successMessage]);

    const filteredAllergies = viewModel.allergies.filter((allergy) =>
        allergy.allergyCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
        allergy.designation.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container mt-5">
            <h1 className="mb-4">Manage Allergies</h1>
            {viewModel.errorMessage && <div className="alert alert-danger">{viewModel.errorMessage}</div>}
            {viewModel.successMessage && <div className="alert alert-success">{viewModel.successMessage}</div>}

            {/* Search bar */}
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Search by allergy code or designation..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="row">
                {filteredAllergies.map((allergy) => (
                    <div className="col-md-4 mb-4" key={allergy.id}>
                        <div className="card h-100 d-flex flex-column">
                            <h4 className="card-header text-primary">{allergy.designation}</h4>
                            <div className="card-body flex-grow-1">
                                <h6 className="card-subtitle mb-2"><strong>Code: </strong>{allergy.allergyCode}</h6>
                                <p className="card-text"><strong>Description: </strong>{allergy.description}</p>
                            </div>
                            <div className="card-footer mt-auto d-flex justify-content-end">
                                <button
                                    className="btn btn-warning me-2"
                                    onClick={() => viewModel.openEditModal(allergy)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => viewModel.deleteAllergy(allergy.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {viewModel.editingAllergy && (
                <EditAllergyModal
                    allergy={viewModel.editingAllergy}
                    onClose={viewModel.closeEditModal}
                    onSave={(dto) => viewModel.updateAllergy(viewModel.editingAllergy.id, dto)}
                />
            )}
        </div>
    );
}

export default ManageAllergies;
