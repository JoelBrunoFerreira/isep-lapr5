import './Staff.css';
import {useState, useEffect} from 'react';
import {useAuth} from '../auth/AuthProvider.jsx';

function StaffProfile() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const {userName} = useAuth ();
    const [staffData, setStaffData] = useState (null);
    const [error, setError] = useState (null);
    const [loading, setLoading] = useState (true);
    const [showAddModal, setShowAddModal] = useState (false);
    const [showEditModal, setShowEditModal] = useState (false);
    const [selectedSpecialization, setSelectedSpecialization] = useState ('');
    const [specializationToEdit, setSpecializationToEdit] = useState ('');
    const [submitError, setSubmitError] = useState (null);

    const specializationsList = [
        'Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Pediatrics',
        'Oncology', 'Gastroenterology', 'Psychiatry', 'Obstetrics', 'Pulmonology',
        'Anesthesiology', 'Surgeon', 'Instrumentalist',
    ];

    useEffect (() => {
        const fetchStaffList = async () => {
            try {
                const response = await fetch (`${apiBaseUrl}/staff`);
                if (!response.ok) {
                    console.log ('Failed to fetch staff list');
                }
                const staffList = await response.json ();

                const matchedStaff = staffList.find (
                    (staff) => staff.email === userName
                );

                if (!matchedStaff) {
                    console.log ('No staff found for the logged-in user');
                }

                setStaffData (matchedStaff);
            } catch (err) {
                setError (err.message);
            } finally {
                setLoading (false);
            }
        };

        fetchStaffList ();
    }, [apiBaseUrl, userName]);

    const handleAddSpecialization = async () => {
        if (!selectedSpecialization) {
            setSubmitError ('Please select a specialization.');
            return;
        }

        try {
            const response = await fetch (
                `${apiBaseUrl}/specialization/${staffData.staffId}`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify ({
                        specializationTypes: selectedSpecialization,
                    }),
                }
            );

            if (!response.ok) {
                console.log ('Failed to add specialization.');
            }

            setStaffData ((prev) => ({
                ...prev,
                specializations: [
                    ...prev.specializations,
                    {specializationTypes: selectedSpecialization},
                ],
            }));

            setShowAddModal (false);
            setSelectedSpecialization ('');
            setSubmitError (null);
        } catch (err) {
            setSubmitError (err.message);
        }
    };

    const handleEditSpecialization = async () => {
        if (!specializationToEdit || !selectedSpecialization) {
            setSubmitError ('Please select both the specialization to edit and the new one.');
            return;
        }

        try {
            const response = await fetch (
                `${apiBaseUrl}/specialization/${staffData.staffId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify ({
                        specializationTypes: selectedSpecialization,
                    }),
                }
            );

            if (!response.ok) {
                console.log ('Failed to edit specialization.');
            }

            setStaffData ((prev) => ({
                ...prev,
                specializations: prev.specializations.map ((s) =>
                    s.specializationTypes === specializationToEdit
                        ? {specializationTypes: selectedSpecialization}
                        : s
                ),
            }));

            setShowEditModal (false);
            setSpecializationToEdit ('');
            setSelectedSpecialization ('');
            setSubmitError (null);
        } catch (err) {
            setSubmitError (err.message);
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (error) {
        return <div className="text-center text-danger mt-5">{error}</div>;
    }

    if (!staffData) {
        return null;
    }

    return (
        <div className="container mt-5">
            <div className="card">
                <div className="card-header">
                    <h4 className="card-title text-primary">
                        {staffData.fullName}
                    </h4>
                </div>
                <div className="card-body">
                    <p><strong>Email: </strong> {staffData.email}</p>
                    <p><strong>Phone Number: </strong> {staffData.phoneNumber}</p>
                    <p><strong>License Number ID: </strong> {staffData.licenseNumberId}</p>
                    <p>
                        <strong>Specialization: </strong>
                        {staffData.specializations.length > 0
                            ? staffData.specializations.map ((s) => s.specializationTypes).join (', ')
                            : 'None'}
                    </p>
                    <i
                        className="bi bi-file-earmark-plus mt-2 add-specialization"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Add Specialization"
                        onClick={() => setShowAddModal (true)}
                    ></i>
                    <i
                        className="bi bi-pencil edit-icon mt-2 edit-specialization"
                        data-toggle="tooltip"
                        data-placement="top"
                        title="Edit Specialization"
                        onClick={() => setShowEditModal (true)}
                    ></i>
                </div>
            </div>


            {/* Add Specialization Modal */}
            {showAddModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Add Specialization</h5>
                                <button
                                    type="button"
                                    className="btn-close close"
                                    onClick={() => setShowAddModal (false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <select
                                    className="form-control"
                                    value={selectedSpecialization}
                                    onChange={(e) =>
                                        setSelectedSpecialization (e.target.value)
                                    }
                                >
                                    <option value="">Select Specialization</option>
                                    {specializationsList.map ((specialization) => (
                                        <option key={specialization} value={specialization}>
                                            {specialization}
                                        </option>
                                    ))}
                                </select>
                                {submitError && (
                                    <p className="text-danger mt-2">{submitError}</p>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowAddModal (false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleAddSpecialization}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit Specialization Modal */}
            {showEditModal && (
                <div className="modal show d-block" tabIndex="-1" role="dialog">
                    <div className="modal-dialog" role="document">
                        <div className="modal-content">
                            <div className="modal-header">
                                <h5 className="modal-title">Edit Specialization</h5>
                                <button
                                    type="button"
                                    className="btn-close close"
                                    onClick={() => setShowEditModal (false)}
                                ></button>
                            </div>
                            <div className="modal-body">
                                <select
                                    className="form-control mb-2"
                                    value={specializationToEdit}
                                    onChange={(e) =>
                                        setSpecializationToEdit (e.target.value)
                                    }
                                >
                                    <option value="">Select Specialization to Edit</option>
                                    {staffData.specializations.map ((s) => (
                                        <option key={s.specializationTypes} value={s.specializationTypes}>
                                            {s.specializationTypes}
                                        </option>
                                    ))}
                                </select>
                                <select
                                    className="form-control"
                                    value={selectedSpecialization}
                                    onChange={(e) =>
                                        setSelectedSpecialization (e.target.value)
                                    }
                                >
                                    <option value="">Select New Specialization</option>
                                    {specializationsList.map ((specialization) => (
                                        <option key={specialization} value={specialization}>
                                            {specialization}
                                        </option>
                                    ))}
                                </select>
                                {submitError && (
                                    <p className="text-danger mt-2">{submitError}</p>
                                )}
                            </div>
                            <div className="modal-footer">
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShowEditModal (false)}
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    className="btn btn-primary"
                                    onClick={handleEditSpecialization}
                                >
                                    Save
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default StaffProfile;
