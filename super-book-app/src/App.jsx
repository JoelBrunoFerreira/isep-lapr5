import './Grid.css';
import AuthProvider from '../src/components/auth/AuthProvider.jsx';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../src/components/routes/ProtectedRoute.jsx';
import AdminPage from '../src/components/pages/AdminPage.jsx';
import StaffPage from '../src/components/pages/StaffPage.jsx';
import Home from '../src/components/pages/Home.jsx';
import PatientPage from "../src/components/pages/PatientPage.jsx";
import PageNotFound from "../src/components/pages/PageNotFound.jsx";

function App() {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route
                        path="/admin"
                        element={
                            <ProtectedRoute allowedRoles={['Admin']}>
                                <AdminPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/staff"
                        element={
                            <ProtectedRoute allowedRoles={['Doctor', 'Nurse', 'Technician']}>
                                <StaffPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/patient"
                        element={
                            <ProtectedRoute allowedRoles={['Patient']}>
                                <PatientPage />
                            </ProtectedRoute>
                        }
                    />
                    {/* 404 -> Page Not Found */}
                    <Route path="*" element={<PageNotFound />} />
                </Routes>
            </Router>
        </AuthProvider>
    );
}

export default App;
