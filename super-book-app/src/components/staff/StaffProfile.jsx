import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthProvider.jsx";

function StaffProfile() {
    const { userName } = useAuth();
    const [staffData, setStaffData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStaffData = async () => {
            try {
                const response = await fetch(`http://localhost:5212/api/staff/2`);
                if (!response.ok) {
                    console.log("Error fetching data from staff");
                }
                const data = await response.json();

                if (data.email === userName) {
                    setStaffData(data);
                } else {
                    setError("Staff not found.");
                }
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStaffData();
    }, [userName]);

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
                    <p><strong>Email:</strong> {staffData.email}</p>
                    <p><strong>Phone Number:</strong> {staffData.phoneNumber}</p>
                    <p><strong>License Number ID:</strong> {staffData.licenseNumberId}</p>
                    <p>
                        <strong>Specialization:</strong> {staffData.specializations.length > 0 ? staffData.specializations.join (", ") : "None"}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default StaffProfile;
