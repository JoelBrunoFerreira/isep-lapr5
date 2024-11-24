import { useAuth } from './AuthProvider.jsx';
import { useNavigate } from 'react-router-dom';

function Logout() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div>
            <nav className="navbar fixed-top bg-black bg-dark d-flex justify-content-between align-items-center">
                <span className="navbar-brand d-flex align-items-center ms-3">
                    <img src="/react.svg" alt="React" width="30" height="24" />
                </span>
                <div className="d-flex">
                    <button
                        className="btn btn-outline-danger me-2"
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>
        </div>
    );
}

export default Logout;