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
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedId, setExpandedId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [expandedAllergyId, setExpandedAllergyId] = useState(null);
    const [editingAllergyId, setEditingAllergyId] = useState(null);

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

    const getFilteredItems = () => {
        if (!searchTerm) return { 
            conditions: medicalRecord?.medicalConditions || [], 
            allergies: medicalRecord?.allergies || [] 
        };
        
        const lowerSearchTerm = searchTerm.toLowerCase();
        
        const filteredConditions = medicalRecord?.medicalConditions?.filter(condition => 
            condition.designation.toLowerCase().includes(lowerSearchTerm)
        ) || [];

        const filteredAllergies = medicalRecord?.allergies?.filter(allergy => 
            allergy.designation.toLowerCase().includes(lowerSearchTerm)
        ) || [];

        return { conditions: filteredConditions, allergies: filteredAllergies };
    };

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    const handleSave = async () => {
        try {
            const updatedRecord = {
                ...medicalRecord,
                notes: medicalRecord.notes || '',
                medicalConditions: medicalRecord.medicalConditions || [],
                allergies: medicalRecord.allergies || []
            };

            await vm.medicalRecordService.updateMedicalRecord(
                medicalRecord.id,
                updatedRecord
            );
            
            onClose();
        } catch (error) {
            console.error('Error saving medical record:', error);
            alert('Failed to save changes. Please try again.');
        }
    };

    const handleDeleteCondition = async (conditionId) => {
        try {
            console.log('Deleting condition:', conditionId);
            console.log('Current conditions:', medicalRecord.medicalConditions);
            
            // Get current conditions excluding the one to delete
            const updatedConditions = medicalRecord.medicalConditions
                .filter(c => c.id !== conditionId)
                .map(c => c.id);
                
            console.log('Updated conditions:', updatedConditions);
            
            const response = await vm.medicalRecordService.updateMedicalRecord(
                medicalRecord.id,
                {
                    medicalConditions: updatedConditions
                }
            );

            setMedicalRecord(response);
            setExpandedId(null);
        } catch (error) {
            console.error('Failed to delete condition:', error);
            alert('Failed to delete condition. Please try again.');
        }
    };

    const handleDeleteAllergy = async (allergyId) => {
        try {
            console.log('Deleting allergy:', allergyId);
            
            // Get current allergies excluding the one to delete
            const updatedAllergies = medicalRecord.allergies
                .filter(a => a.id !== allergyId)
                .map(a => a.id);
                
            console.log('Updated allergies:', updatedAllergies);
            
            const response = await vm.medicalRecordService.updateMedicalRecord(
                medicalRecord.id,
                {
                    allergies: updatedAllergies
                }
            );

            setMedicalRecord(response);
            setExpandedId(null);
        } catch (error) {
            console.error('Failed to delete allergy:', error);
            alert('Failed to delete allergy. Please try again.');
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

                        {/* Notes Section - Add this before the tabs */}
                        <div className="mb-4">
                            <h6 className="fw-bold">Notes</h6>
                            <div className="form-group">
                                <textarea
                                    className="form-control"
                                    rows="3"
                                    placeholder="Add medical record notes here..."
                                    value={medicalRecord?.notes || ''}
                                    onChange={(e) => {
                                        setMedicalRecord({
                                            ...medicalRecord,
                                            notes: e.target.value
                                        });
                                    }}
                                />
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className="mb-4">
                            <div className="input-group">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search medical conditions or allergies..."
                                    value={searchTerm}
                                    onChange={handleSearch}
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
                                        getFilteredItems().conditions.map((condition) => (
                                            <div key={condition._id} className="list-group-item">
                                                <div 
                                                    className="d-flex justify-content-between align-items-center"
                                                    onClick={() => setExpandedId(expandedId === condition._id ? null : condition._id)}
                                                    style={{ cursor: 'pointer' }}
                                                >
                                                    <div>
                                                        {condition.designation}
                                                        <small className="text-muted ms-2">({expandedId === condition._id ? 'click to hide details' : 'click to view details'})</small>
                                                    </div>
                                                </div>
                                                
                                                {/* Expanded Details */}
                                                {expandedId === condition._id && (
                                                    <div className="mt-3">
                                                        {editingId === condition._id ? (
                                                            // Edit Form
                                                            <div className="px-3">
                                                                <div className="mb-3">
                                                                    <label className="form-label">Description</label>
                                                                    <textarea 
                                                                        className="form-control"
                                                                        value={condition.description || ''}
                                                                        onChange={(e) => {
                                                                            const updatedConditions = medicalRecord?.medicalConditions?.map(c => 
                                                                                c._id === condition._id 
                                                                                    ? { ...c, description: e.target.value }
                                                                                    : c
                                                                            );
                                                                            setMedicalRecord({
                                                                                ...medicalRecord,
                                                                                medicalConditions: updatedConditions
                                                                            });
                                                                        }}
                                                                    />
                                                                </div>
                                                                <div className="mb-3">
                                                                    <label className="form-label">Symptoms</label>
                                                                    <textarea 
                                                                        className="form-control"
                                                                        value={condition.symptoms || ''}
                                                                        onChange={(e) => {
                                                                            const updatedConditions = medicalRecord?.medicalConditions?.map(c => 
                                                                                c._id === condition._id 
                                                                                    ? { ...c, symptoms: e.target.value }
                                                                                    : c
                                                                            );
                                                                            setMedicalRecord({
                                                                                ...medicalRecord,
                                                                                medicalConditions: updatedConditions
                                                                            });
                                                                        }}
                                                                    />
                                                                </div>
                                                                <div className="d-flex justify-content-end gap-2">
                                                                    <button 
                                                                        className="btn btn-secondary btn-sm"
                                                                        onClick={() => setEditingId(null)}
                                                                    >
                                                                        Cancel
                                                                    </button>
                                                                    <button 
                                                                        className="btn btn-primary btn-sm"
                                                                        onClick={() => {
                                                                            setEditingId(null);
                                                                        }}
                                                                    >
                                                                        Save
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            // View Details
                                                            <div className="px-3">
                                                                {condition.description && (
                                                                    <div className="mb-2">
                                                                        <strong>Description:</strong>
                                                                        <p className="mb-1">{condition.description}</p>
                                                                    </div>
                                                                )}
                                                                {condition.symptoms && (
                                                                    <div className="mb-2">
                                                                        <strong>Symptoms:</strong>
                                                                        <p className="mb-1">{condition.symptoms}</p>
                                                                    </div>
                                                                )}
                                                                <div className="d-flex justify-content-end gap-2">
                                                                    <button 
                                                                        className="btn btn-link btn-sm text-danger"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            if (window.confirm('Are you sure you want to delete this condition?')) {
                                                                                handleDeleteCondition(condition.id);
                                                                            }
                                                                        }}
                                                                    >
                                                                        <i className="fas fa-trash"></i> Delete
                                                                    </button>
                                                                    <button 
                                                                        className="btn btn-link btn-sm"
                                                                        onClick={(e) => {
                                                                            e.stopPropagation();
                                                                            setEditingId(condition._id);
                                                                        }}
                                                                    >
                                                                        <i className="fas fa-edit"></i> Edit
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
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
                                                    onChange={(e) => setSelectedAllergy(e.target.value)}
                                                >
                                                    <option value="">Select an allergy...</option>
                                                    {availableAllergies.map(allergy => (
                                                        <option key={allergy._id} value={allergy._id}>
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
                                {/* Display existing allergies */}
                                <div className="list-group">
                                    {getFilteredItems().allergies.map((allergy) => (
                                        <div 
                                            key={allergy._id}
                                            className="card mb-2 cursor-pointer"
                                            onClick={() => {
                                                setExpandedId(expandedId === allergy._id ? null : allergy._id);
                                            }}
                                        >
                                            <div className="card-body">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <span>{allergy.designation}</span>
                                                        <small className="text-muted ms-2">
                                                            ({expandedId === allergy._id ? 'click to hide details' : 'click to view details'})
                                                        </small>
                                                    </div>
                                                    <i className={`fas fa-chevron-${expandedId === allergy._id ? 'up' : 'down'}`} />
                                                </div>
                                                
                                                {expandedId === allergy._id && (
                                                    <div className="px-3">
                                                        {allergy.description && (
                                                            <div className="mb-2">
                                                                <strong>Description:</strong>
                                                                <p className="mb-1">{allergy.description}</p>
                                                            </div>
                                                        )}
                                                        <div className="d-flex justify-content-end gap-2">
                                                            <button 
                                                                className="btn btn-link btn-sm text-danger"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    if (window.confirm('Are you sure you want to delete this allergy?')) {
                                                                        handleDeleteAllergy(allergy.id);
                                                                    }
                                                                }}
                                                            >
                                                                <i className="fas fa-trash"></i> Delete
                                                            </button>
                                                            <button 
                                                                className="btn btn-link btn-sm"
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    setEditingId(allergy.id);
                                                                }}
                                                            >
                                                                <i className="fas fa-edit"></i> Edit
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                    {(!getFilteredItems().allergies || getFilteredItems().allergies.length === 0) && (
                                        <div className="list-group-item">No allergies recorded</div>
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
                        <button
                            type="button"
                            className="btn btn-primary"
                            onClick={handleSave}
                        >
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MedicalRecordModal;