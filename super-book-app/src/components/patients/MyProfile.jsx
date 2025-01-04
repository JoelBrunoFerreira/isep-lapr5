import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthProvider.jsx";
import EditMyProfile from "./EditMyProfile.jsx";

function MyProfile() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const { userName } = useAuth();
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/patient`);
                if (!response.ok) {
                    console.log("Error fetching user!");
                }
                const data = await response.json();
                const user = data.find((patient) => patient.email === userName);
                setUserData(user || null);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [apiBaseUrl, userName]);

    const handleDownloadMedicalRecord = async () => {
        try {
            const response = await fetch(`http://localhost:4000/api/medicalRecord/download/patient/${userData.medicalRecordNumber}`, {
                method: 'GET',
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Failed to download medical record');
            }

            // Get the filename from the Content-Disposition header or use a default
            const contentDisposition = response.headers.get('Content-Disposition');
            const fileName = contentDisposition 
                ? contentDisposition.split('filename=')[1].replace(/"/g, '')
                : `medical_record_${userData.medicalRecordNumber}.json`;

            // Convert response to blob
            const blob = await response.blob();
            
            // Create download link and trigger download
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            
            // Cleanup
            window.URL.revokeObjectURL(url);
            document.body.removeChild(link);
        } catch (error) {
            console.error('Error downloading medical record:', error);
            alert('Failed to download medical record. Please try again later.');
        }
    };

    if (loading) {
        return <div className="text-center mt-5">Loading...</div>;
    }

    if (error) {
        return <div className="alert alert-danger mt-5">{error}</div>;
    }

    if (!userData) {
        return (
            <div className="alert alert-warning mt-5">
                No information was found for the user {userName}.
            </div>
        );
    }

    return (
        <div className="container mt-5">
            <h2 className="mb-4">Your Profile</h2>
            <div className="card">
                <div className="card-body">
                    <h4 className="card-title text-primary">
                        {userData.firstName} {userData.lastName}
                    </h4>
                    <p className="card-text">
                        <strong>Email:</strong> {userData.email}
                    </p>
                    <p className="card-text">
                        <strong>Phone Number:</strong> {userData.phoneNumber}
                    </p>
                    <p className="card-text">
                        <strong>Birth date:</strong>{" "}
                        {new Date(userData.dateOfBirth).toLocaleDateString()}
                    </p>
                    <p className="card-text">
                        <strong>Gender:</strong> {userData.gender}
                    </p>
                    <p className="card-text">
                        <strong>Emergency contact:</strong> {userData.emergencyContact}
                    </p>
                </div>
            </div>
            <div className="mt-3">
                <button
                    className="btn btn-warning me-2"
                    data-bs-toggle="modal"
                    data-bs-target="#editProfileModal"
                >
                    Edit profile
                </button>
                <button
                    className="btn btn-primary"
                    onClick={handleDownloadMedicalRecord}
                >
                    Download Medical Record
                </button>
            </div>

            <EditMyProfile userData={userData} setUserData={setUserData} />
        </div>
    );
}

export default MyProfile;
