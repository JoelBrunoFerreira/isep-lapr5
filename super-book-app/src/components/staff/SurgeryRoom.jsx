import './Staff.css';
import { useState, useEffect } from 'react';

function SurgeryRooms() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [error, setError] = useState (null);
    const [loading, setLoading] = useState (true);

    useEffect(() => {
        const fetchRoomsData = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/room`);
                if (!response.ok) {
                    throw new Error('Failed to fetch rooms data');
                }

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRoomsData();
    }, [apiBaseUrl]);

    const open3DFloor = () => {
        const url = `${apiBaseUrl}/room/3DFloor`;
        window.open(url, '_blank');
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="container mt-5">
            <h4 className="text-primary mb-4">Surgery Rooms Overview</h4>
            <button
                className="btn btn-success mt-4"
                onClick={open3DFloor} // Trigger backend to open the 3D floor page
            >
                Open 3D Floor
            </button>
        </div>
    );
}

export default SurgeryRooms;
