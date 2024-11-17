import './Grid.css';
import AuthProvider from '../src/components/auth/AuthProvider.jsx';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import ProtectedRoute from '../src/components/routes/ProtectedRoute.jsx';
import AdminPage from './components/views/AdminPage.jsx';
import StaffPage from './components/views/StaffPage.jsx';
import Home from './components/views/Home.jsx';
import PatientPage from "./components/views/PatientPage.jsx";
import PageNotFound from "./components/views/PageNotFound.jsx";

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
