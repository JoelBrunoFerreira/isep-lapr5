import { useState, useEffect } from "react";
import { useAuth } from "../auth/AuthProvider.jsx";

function StaffProfile() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const { userName } = useAuth();
    const [staffData, setStaffData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStaffList = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/staff`);
                if (!response.ok) {
                    console.log("Failed to fetch staff list");
                }
                const staffList = await response.json();

                const matchedStaff = staffList.find(
                    (staff) => staff.email === userName
                );

                if (!matchedStaff) {
                    console.log("No staff found for the logged-in user");
                }

                setStaffData(matchedStaff);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchStaffList();
    }, [apiBaseUrl, userName]);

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
                            ? staffData.specializations.map(s => s.specializationTypes).join(", ")
                            : "None"}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default StaffProfile;
