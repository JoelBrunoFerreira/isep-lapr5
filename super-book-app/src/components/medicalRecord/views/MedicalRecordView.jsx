import React from 'react';

function MedicalRecordView({ vm }) {
    const { medicalRecord, loading, error, activeTab } = vm;

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!medicalRecord) return <div>No medical record found</div>;

    return (
        <div className="container mt-4">
            <div className="medical-record-container">
                <h2>Medical Record</h2>
                <div className="mb-4">
                    <h4>Notes</h4>
                    <div className="card">
                        <div className="card-body">
                            {medicalRecord.notes ? (
                                <p className="mb-0">{medicalRecord.notes}</p>
                            ) : (
                                <p className="text-muted mb-0">No notes recorded</p>
                            )}
                        </div>
                    </div>
                </div>
                <div className="medical-record-details">
                    <div className="record-header">
                        <h3>Medical Record Number: {medicalRecord.medicalRecordNumber}</h3>
                        <p>Patient ID: {medicalRecord.patientId}</p>
                    </div>

                    {/* Tabs */}
                    <ul className="nav nav-tabs mb-3">
                        <li className="nav-item">
                            <button 
                                className={`nav-link ${activeTab === 'conditions' ? 'active' : ''}`}
                                onClick={() => vm.handleTabChange('conditions')}
                            >
                                Medical Conditions
                            </button>
                        </li>
                        <li className="nav-item">
                            <button 
                                className={`nav-link ${activeTab === 'allergies' ? 'active' : ''}`}
                                onClick={() => vm.handleTabChange('allergies')}
                            >
                                Allergies
                            </button>
                        </li>
                    </ul>

                    {/* Content */}
                    {activeTab === 'conditions' && (
                        <div className="medical-conditions">
                            <h4>Medical Conditions</h4>
                            {medicalRecord.medicalConditions.length > 0 ? (
                                <ul className="list-group">
                                    {medicalRecord.medicalConditions.map((condition, index) => (
                                        <li key={index} className="list-group-item">
                                            <strong>{condition.designation}</strong>
                                            {condition.description && (
                                                <p className="mb-0 text-muted">{condition.description}</p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p>No medical conditions recorded</p>
                            )}
                        </div>
                    )}

                    {activeTab === 'allergies' && (
                        <div className="allergies">
                            <h4>Allergies</h4>
                            <p>No allergies recorded</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default MedicalRecordView;
