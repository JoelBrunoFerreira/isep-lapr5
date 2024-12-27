import React, { useState, useEffect } from 'react';
import MedicalRecordViewModel from '../viewModels/MedicalRecordViewModel';

function MedicalRecordModal({ patient, onClose, show }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState('conditions');
    const [showDropdown, setShowDropdown] = useState(false);
    const [availableConditions, setAvailableConditions] = useState([]);
    const [vm] = useState(() => new MedicalRecordViewModel());
    const [medicalRecord, setMedicalRecord] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedCondition, setSelectedCondition] = useState('');
    const [showAllergiesDropdown, setShowAllergiesDropdown] = useState(false);
    const [availableAllergies, setAvailableAllergies] = useState([]);
    const [selectedAllergy, setSelectedAllergy] = useState('');

    const handleAddConditionClick = async () => {
        setShowDropdown(!showDropdown);
        if (!showDropdown && availableConditions.length === 0) {
            try {
                const conditions = await vm.medicalRecordService.getAllMedicalConditions();
                setAvailableConditions(conditions);
            } catch (error) {
                console.error('Failed to fetch conditions:', error);
            }
        }
    };

    const handleConditionSelect = (event) => {
        setSelectedCondition(event.target.value);
    };

    const handleAddCondition = async () => {
        if (!selectedCondition) return;
        
        try {
            const currentConditions = medicalRecord?.medicalConditions?.map(c => c.id) || [];
            
            const response = await vm.medicalRecordService.updateMedicalRecord(
                medicalRecord.id,
                {
                    medicalConditions: [...currentConditions, selectedCondition]
                }
            );

            setMedicalRecord(response);
            
            setSelectedCondition('');
            setShowDropdown(false);
        } catch (error) {
            console.error('Failed to add condition:', error);
        }
    };

    const handleAddAllergyClick = async () => {
        setShowAllergiesDropdown(!showAllergiesDropdown);
        if (!showAllergiesDropdown && availableAllergies.length === 0) {
            try {
                const allergies = await vm.medicalRecordService.getAllAllergies();
                setAvailableAllergies(allergies);
            } catch (error) {
                console.error('Failed to fetch allergies:', error);
            }
        }
    };

    const handleAllergySelect = (event) => {
        setSelectedAllergy(event.target.value);
    };

    const handleAddAllergy = async () => {
        if (!selectedAllergy) return;
        
        try {
            const currentAllergies = medicalRecord?.allergies?.map(a => a.id) || [];
            
            const response = await vm.medicalRecordService.updateMedicalRecord(
                medicalRecord.id,
                {
                    allergies: [...currentAllergies, selectedAllergy]
                }
            );

            setMedicalRecord(response);
            
            setSelectedAllergy('');
            setShowAllergiesDropdown(false);
        } catch (error) {
            console.error('Failed to add allergy:', error);
        }
    };

    const handleTabChange = (tab) => {
        setActiveTab(tab);
        if (tab === 'allergies' && availableAllergies.length === 0) {
            loadAllergies();
        }
    };

    const loadAllergies = async () => {
        try {
            const allergies = await vm.medicalRecordService.getAllAllergies();
            setAvailableAllergies(allergies);
        } catch (error) {
            console.error('Failed to fetch allergies:', error);
        }
    };

    useEffect(() => {
        const fetchMedicalRecord = async () => {
            if (patient?.medicalRecordNumber) {
                try {
                    await vm.fetchMedicalRecord(patient.medicalRecordNumber);
                    setMedicalRecord(vm.medicalRecord);
                } catch (err) {
                    setError('Failed to fetch medical record');
                } finally {
                    setLoading(false);
                }
            }
        };

        fetchMedicalRecord();
    }, [patient?.medicalRecordNumber]);

    if (!show) return null;

    return (
        <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ display: "block", backgroundColor: "rgba(0, 0, 0, 0.5)" }}
            aria-hidden={!show}
        >
            <div className="modal-dialog modal-lg" role="document">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{`${patient.fullName} Medical Record`}</h5>
                        <button
                            type="button"
                            className="btn-close"
                            aria-label="Close"
                            onClick={onClose}
                        ></button>
                    </div>
                    <div className="modal-body">
                        <div className="mb-4">
                            <h6 className="fw-bold">Patient Information</h6>
                            <div className="row">
                                <div className="col-md-6">
                                    <p><strong>Name:</strong> {patient.fullName}</p>
                                </div>
                                <div className="col-md-6">
                                    <p><strong>Medical Record Number:</strong> {patient.medicalRecordNumber}</p>
                                </div>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="mb-4">
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search medical conditions or allergies..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                                <button className="btn btn-outline-secondary" type="button">
                                    <i className="bi bi-search"></i>
                                </button>
                            </div>
                        </div>

                        <ul className="nav nav-tabs mb-3">
                            <li className="nav-item">
                                <button 
                                    className={`nav-link ${activeTab === 'conditions' ? 'active' : ''}`}
                                    onClick={() => handleTabChange('conditions')}
                                >
                                    Medical Conditions
                                </button>
                            </li>
                            <li className="nav-item">
                                <button 
                                    className={`nav-link ${activeTab === 'allergies' ? 'active' : ''}`}
                                    onClick={() => handleTabChange('allergies')}
                                >
                                    Allergies
                                </button>
                            </li>
                        </ul>

                        {/* Content Area */}
                        <div className="tab-content">
                            <div className={`tab-pane ${activeTab === 'conditions' ? 'active show' : ''}`}>
                                <div className="d-flex flex-column mb-3">
                                    <button 
                                        className="btn btn-primary align-self-end mb-2"
                                        onClick={handleAddConditionClick}
                                    >
                                        {showDropdown ? '- Cancel' : '+ Add Condition'}
                                    </button>
                                    
                                    {showDropdown && (
                                        <div className="card">
                                            <div className="card-body">
                                                <select 
                                                    className="form-select mb-2"
                                                    value={selectedCondition}
                                                    onChange={handleConditionSelect}
                                                >
                                                    <option value="">Select a medical condition...</option>
                                                    {availableConditions.map(condition => (
                                                        <option key={condition.id} value={condition.id}>
                                                            {condition.designation}
                                                        </option>
                                                    ))}
                                                </select>
                                                <button 
                                                    className="btn btn-success btn-sm"
                                                    onClick={handleAddCondition}
                                                    disabled={!selectedCondition}
                                                >
                                                    Add Selected Condition
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="list-group">
                                    {loading ? (
                                        <div className="list-group-item">Loading...</div>
                                    ) : error ? (
                                        <div className="list-group-item text-danger">{error}</div>
                                    ) : medicalRecord?.medicalConditions?.length > 0 ? (
                                        medicalRecord.medicalConditions.map((condition, index) => (
                                            <div key={index} className="list-group-item">
                                                <h6 className="mb-1">{condition.designation}</h6>
                                                {condition.description && (
                                                    <p className="mb-1 text-muted">{condition.description}</p>
                                                )}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="list-group-item">
                                            <p className="mb-1"><strong>No medical conditions recorded</strong></p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <div className={`tab-pane ${activeTab === 'allergies' ? 'active show' : ''}`}>
                                <div className="d-flex flex-column mb-3">
                                    <button 
                                        className="btn btn-primary align-self-end mb-2"
                                        onClick={handleAddAllergyClick}
                                    >
                                        {showAllergiesDropdown ? '- Cancel' : '+ Add Allergy'}
                                    </button>
                                    
                                    {showAllergiesDropdown && (
                                        <div className="card">
                                            <div className="card-body">
                                                <select 
                                                    className="form-select mb-2"
                                                    value={selectedAllergy}
                                                    onChange={handleAllergySelect}
                                                >
                                                    <option value="">Select an allergy...</option>
                                                    {availableAllergies.map(allergy => (
                                                        <option key={allergy.id} value={allergy.id}>
                                                            {allergy.designation}
                                                        </option>
                                                    ))}
                                                </select>
                                                <button 
                                                    className="btn btn-success btn-sm"
                                                    onClick={handleAddAllergy}
                                                    disabled={!selectedAllergy}
                                                >
                                                    Add Selected Allergy
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="list-group">
                                    {loading ? (
                                        <div className="list-group-item">Loading...</div>
                                    ) : error ? (
                                        <div className="list-group-item text-danger">{error}</div>
                                    ) : medicalRecord?.allergies?.length > 0 ? (
                                        medicalRecord.allergies.map((allergy, index) => (
                                            <div key={index} className="list-group-item">
                                                <h6 className="mb-1">{allergy.designation}</h6>
                                                {allergy.description && (
                                                    <p className="mb-1 text-muted">{allergy.description}</p>
                                                )}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="list-group-item">
                                            <p className="mb-1"><strong>No allergies recorded</strong></p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-footer">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MedicalRecordModal;