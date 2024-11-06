import './Grid.css';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Navbar from '../src/components/layout/Navbar.jsx';
import AdminPage from '../src/components/pages/AdminPage.jsx';
import { AuthProvider, useAuth } from './components/auth/AuthContext.jsx';
import Footer from "./components/layout/Footer.jsx";
import Logo from "./components/layout/Logo.jsx";

function ProtectedRoute({ children }) {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? children : <Navigate to="/" />;
}

function App() {
    return (
        <AuthProvider>
            <Router>
                <div>
                    <Navbar />
                    <Routes>
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute>
                                    <AdminPage />
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </div>
            </Router>
            <Logo />
            <Footer />
        </AuthProvider>
    );
}

export default App;
