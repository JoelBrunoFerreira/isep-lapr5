import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import MedicalRecordViewModel from '../viewModels/MedicalRecordViewModel';

const MedicalRecordView = () => {
    const { medicalRecordNumber } = useParams();
    const [viewModel] = useState(new MedicalRecordViewModel());
    const [medicalRecord, setMedicalRecord] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                await viewModel.fetchMedicalRecord(medicalRecordNumber);
                setMedicalRecord(viewModel.medicalRecord);
                setLoading(viewModel.loading);
                setError(viewModel.error);
            } catch (err) {
                setError('Failed to fetch medical record');
                setLoading(false);
            }
        };

        fetchData();
    }, [medicalRecordNumber]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!medicalRecord) return <div>No medical record found</div>;

    return (
        <div className="medical-record-container">
            <h2>Medical Record</h2>
            <div className="medical-record-details">
                <div className="record-header">
                    <h3>Medical Record Number: {medicalRecord.medicalRecordNumber}</h3>
                    <p>Patient ID: {medicalRecord.patientId}</p>
                </div>
                
                <div className="medical-conditions">
                    <h4>Medical Conditions</h4>
                    {medicalRecord.medicalConditions.length > 0 ? (
                        <ul>
                            {medicalRecord.medicalConditions.map((condition, index) => (
                                <li key={index}>
                                    <strong>{condition.designation}</strong>
                                    {condition.description && (
                                        <p>{condition.description}</p>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p>No medical conditions recorded</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MedicalRecordView;
