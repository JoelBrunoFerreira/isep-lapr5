import '../../Grid.css';
import './Pages.css';
import { useState } from 'react';
import { useAuth } from '../auth/AuthProvider.jsx';
import Logout from "../auth/Logout.jsx";
import Footer from "../layout/Footer.jsx";
import EditMyProfile from "../patient/EditMyProfile.jsx";
import DeleteMyAccount from "../patient/DeleteMyAccount.jsx";

function PatientPage() {
    const [selectedOption, setSelectedOption] = useState('');
    const [openAppointments, setOpenAppointments] = useState(false);
    const { userName } = useAuth();

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const renderContent = () => {
        switch (selectedOption) {
            case 'Edit my profile':
                return <EditMyProfile />;
            case 'Delete my account':
                return <DeleteMyAccount />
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
                    <div className="col-md-3 bg-dark text-white vh-100">
                        <h1 className="text-center text-danger py-3">Super Book App</h1>
                        <ul className="nav flex-column px-3">
                            {/* Edit Profile */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Edit my profile")}
                            >
                                <navlink href="#" className="nav-link text-white">
                                    Edit my profile
                                </navlink>
                            </li>

                            {/* Appointments */}
                            <li className="nav-item py-2">
                                <navlink
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openAppointments}
                                    aria-controls="appointments-submenu"
                                    onClick={() => setOpenAppointments (!openAppointments)}
                                >
                                    Appointments <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </navlink>
                                <div
                                    className={`collapse ${openAppointments ? "show" : ""}`}
                                    id="appointments-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Check my appointments")}
                                        >
                                            <navlink href="#" className="nav-link text-white inside-option">
                                                Check my appointments
                                            </navlink>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Schedule an appointment")}
                                        >
                                            <navlink href="#" className="nav-link text-white inside-option">
                                                Schedule an appointment
                                            </navlink>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Surgeries */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Surgeries")}
                            >
                                <navlink href="#" className="nav-link text-white">
                                    Surgeries
                                </navlink>
                            </li>

                            {/* Delete Account */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("Delete my account")}
                            >
                                <navlink href="#" className="nav-link text-white">
                                    Delete my account <i className="bi bi-trash delete-account"></i>
                                </navlink>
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
