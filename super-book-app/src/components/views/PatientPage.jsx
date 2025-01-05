import '../../Grid.css';
import './Views.css';
import { useState } from 'react';
import { useAuth } from '../auth/AuthProvider.jsx';
import Logout from "../auth/Logout.jsx";
import Footer from "../layout/Footer.jsx";
import DeleteMyAccount from "../patients/DeleteMyAccount.jsx";
import MyProfile from "../patients/MyProfile.jsx";
import PrivacyPolicy from "../rgpd/PrivacyPolicy.jsx";

function PatientPage() {
    const [selectedOption, setSelectedOption] = useState('');
    const [openAppointments, setOpenAppointments] = useState(false);
    const { userName } = useAuth();

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const renderContent = () => {
        switch (selectedOption) {
            case 'My profile':
                return <MyProfile />;
            case 'Delete my account':
                return <DeleteMyAccount />;
            case 'Privacy policy':
                return <PrivacyPolicy />;
            case 'Check my appointments':
                return 'Not implemented yet';
            case 'Schedule an appointment':
                return 'Not implemented yet';
            case 'Surgeries':
                return 'Not implemented yet';
            default:
                return <h4>Select an option to see its content.</h4>;
        }
    };

    return (
        <div>
            <Logout />

            <div className="container-fluid mt-5">
                <div className="row">
                    {/* Sidebar */}
                    <div className="col-md-3 bg-dark text-white sidebar-full-height">
                        <h1 className="text-center text-danger py-3">Super Book App</h1>
                        <ul className="nav flex-column px-3">
                            {/* Edit StaffProfile */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("My profile")}
                            >
                                <a href="#" className="nav-link text-white">
                                    My profile <i className="bi bi-person-circle staff-Profile"></i>
                                </a>
                            </li>

                            {/* Appointments */}
                            <li className="nav-item py-2">
                                <a
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openAppointments}
                                    aria-controls="appointments-submenu"
                                    onClick={() => setOpenAppointments (!openAppointments)}
                                >
                                    Appointments <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </a>
                                <div
                                    className={`collapse ${openAppointments ? "show" : ""}`}
                                    id="appointments-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Check my appointments")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                Check my appointments
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Schedule an appointment")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                Schedule an appointment
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Surgeries */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Surgeries")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Surgeries <i className="bi bi-bandaid manage-surgeries"></i>
                                </a>
                            </li>

                            {/* Delete Account */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Delete my account")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Delete my account <i className="bi bi-trash delete-account"></i>
                                </a>
                            </li>

                            {/* Privacy Policy */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Privacy policy")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Privacy Policy <i className="bi bi-file-earmark-medical privacy-policy"></i>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Display content */}
                    <div className="col-md-9">
                        <div className="p-3">
                            <h1 className="text-center main-title">Welcome, {userName || 'Guest'}!</h1>
                            {renderContent()}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default PatientPage;
