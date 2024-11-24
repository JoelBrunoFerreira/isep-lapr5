import './Staff.css';
import { useState, useEffect } from 'react';

function SurgeryRooms() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [stats, setStats] = useState({ totalRooms: 0, activeRooms: 0 });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRoomStats = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/room/roomStats`);
                if (!response.ok) {
                    throw new Error('Failed to fetch room stats');
                }
                const data = await response.json();
                setStats(data); 
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchRoomStats();

        
        const interval = setInterval(fetchRoomStats, 1000);
        return () => clearInterval(interval); // Cleanup on unmount
    }, [apiBaseUrl]);

    const open3DFloor = () => {
        const url = `${apiBaseUrl}/room/3DFloor`;
        window.open(url, '_blank');
    };

    if (loading) {
        return (
            <div className="loading-spinner">
                <div className="spinner"></div>
                <p>Loading...</p>
            </div>
        );
    }

    if (error) {
        return <div className="error">Error: {error}</div>;
    }

    return (
        <div className="container mt-5">
            <h4 className="text-primary mb-4">Surgery Rooms Overview</h4>
            
            <div className="stats">
                <p><strong>Total Rooms:</strong> {stats.totalRooms}</p>
                <p><strong>Active Rooms:</strong> {stats.activeRooms}</p>
            </div>

            <button
                className="btn btn-success mt-4"
                onClick={open3DFloor}
            >
                Open 3D Floor
            </button>
        </div>
    );
}

export default SurgeryRooms;
