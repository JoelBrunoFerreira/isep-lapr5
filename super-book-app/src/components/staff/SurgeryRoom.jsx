import './Staff.css';
import { useState, useEffect } from 'react';

function SurgeryRooms() {
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;
    const threeDModuleUrl = import.meta.env.VITE_3D_MODULE_URL;
    const [stats, setStats] = useState({ totalRooms: 0, activeRooms: 0 });
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    const [show3DView, setShow3DView] = useState(false);

    useEffect(() => {
        let isMounted = true;

        const fetchRoomStats = async () => {
            try {
                const response = await fetch(`${apiBaseUrl}/room/roomStats`);
                if (!response.ok) {
                    throw new Error('Failed to fetch room stats');
                }
                const data = await response.json();
                if (isMounted) {
                    setStats(data);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                }
            } finally {
                if (isMounted) {
                    setLoading(false);
                }
            }
        };

        fetchRoomStats();

        const interval = setInterval(fetchRoomStats, 30000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [apiBaseUrl]);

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
                onClick={() => setShow3DView(!show3DView)}
            >
                {show3DView ? 'Hide 3D Floor' : 'Show 3D Floor'}
            </button>

            {show3DView && (
                <div className="three-d-container mt-4">
                    <iframe
                        src={`${threeDModuleUrl}/surgery_floor.html`}
                        title="3D Surgery Floor View"
                        width="100%"
                        height="600px"
                        style={{
                            border: 'none',
                            borderRadius: '8px',
                            backgroundColor: 'white',
                            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default SurgeryRooms;
