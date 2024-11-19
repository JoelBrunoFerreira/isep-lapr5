import '../../Grid.css';
import './Views.css';
import { useState } from 'react';
import { useAuth } from "../auth/AuthProvider.jsx";
import Logout from "../auth/Logout.jsx";
import Footer from "../layout/Footer.jsx";
import RequestOperation from "../staff/RequestOperation.jsx";
import ManageOperationRequisition from "../staff/ManageOperationRequisition.jsx";
import StaffProfile from "../staff/StaffProfile.jsx";


function StaffPage() {
    const [selectedOption, setSelectedOption] = useState('');
    const { userName } = useAuth();

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const renderContent = () => {
        switch (selectedOption) {
            case 'StaffProfile':
                return <StaffProfile />;
            case 'RequestOperation':
                return <RequestOperation />;
            case 'ManageOperations':
                return <ManageOperationRequisition />;
            case 'Surgeries':
                return "Not implemented yet";
            case 'Delete my account':
                return "Not implemented yet";
            default:
                return <h4>Select an option to see its content.</h4>;
        }
    };

    const greetStaff = () => {
        if (userName.charAt(0) === 'D') {
            return "Doctor"
        } else if (userName.charAt(0) === 'N') {
            return "Nurse"
        } else if (userName.charAt(0) === 'T') {
            return "Technician"
        }
    }

    return (
        <div>
            <Logout />

            <div className="container-fluid mt-5">
                <div className="row">
                    {/* Sidebar */}
                    <div className="col-md-3 bg-dark text-white vh-100">
                        <h1 className="text-center text-danger py-3">Super Book Staff</h1>
                        <ul className="nav flex-column px-3">
                            {/* Edit StaffProfile */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("StaffProfile")}
                            >
                                <a href="#" className="nav-link text-white">
                                    {greetStaff ()} Profile <i className="bi bi-person-circle staff-Profile"></i>
                                </a>
                            </li>
                            {/* Request Operation */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick ("RequestOperation")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Request an Operation <i className="bi bi-journal-check book-operation"></i>
                                </a>
                            </li>

                            {/* Manage Operations */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick ("ManageOperations")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Manage Operations <i className="bi bi-gear manage-operations"></i>
                                </a>
                            </li>

                            {/* Surgeries */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick ("Surgeries")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Surgeries <i className="bi bi-bandaid manage-surgeries"></i>
                                </a>
                            </li>

                            {/* Delete Account */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick ("Delete my account")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Delete my account <i className="bi bi-trash delete-account"></i>
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Display content */}
                    <div className="col-md-9">
                        <div className="p-3">
                            <h1 className="text-center main-title">Welcome, {greetStaff () || 'Guest'}!</h1>
                            {renderContent ()}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default StaffPage;