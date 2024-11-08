import { useAuth } from '../auth/AuthProvider.jsx';
import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children, allowedRoles }) {
    const { isAuthenticated, role } = useAuth();

    if (isAuthenticated && allowedRoles.includes(role)) {
        return children;
    } else if (isAuthenticated) {
        return <Navigate to="/staff" />;
    } else {
        return <Navigate to="/" />;
    }
}

export default ProtectedRoute;