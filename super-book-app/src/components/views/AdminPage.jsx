import '../../Grid.css';
import './Views.css';
import { useState } from 'react';
import Logout from "../auth/Logout.jsx";
import ManageStaff from "../backOfficeUsers/ManageStaff.jsx";
import ManagePatients from "../backOfficeUsers/ManagePatients.jsx";
import ManageAccounts from "../backOfficeUsers/ManageAccounts.jsx";
import AddOperationType from "../operationTypes/AddOperationType.jsx";
import ManageOperationTypes from "../operationTypes/ManageOperationTypes.jsx";
import ManageSurgeryRoomTypes from '../surgeryTypes/ManageSurgeryRoomTypes.jsx';
import ManageSurgeryRooms from '../surgeryRooms/ManageSurgeryRooms.jsx';
import ManageMedicalConditionsView from '../medicalConditions/views/ManageMedicalConditionsView.jsx';
import ManageAllergies from "../allergies/views/ManageAllergies.jsx";
import AddAllergy from "../allergies/views/AddAllergy.jsx";
import { AllergyService } from "../allergies/services/AllergyService";
import { useAllergyViewModel } from "../allergies/viewModels/AllergyViewModel";
import ManageSpecializations from "../specializations/views/ManageSpecializations.jsx";
import AddSpecialization from "../specializations/views/AddSpecialization.jsx";
import { SpecializationService } from "../specializations/services/SpecializationService";
import { useSpecializationViewModel } from "../specializations/viewModels/SpecializationViewModel";



const apiBaseUrl = import.meta.env.VITE_API_NODE_URL;
const allergyService = new AllergyService(apiBaseUrl);
const specializationService = new SpecializationService(apiBaseUrl);

function AdminPage() {
    const allergyViewModel = useAllergyViewModel(allergyService);
    const [selectedOption, setSelectedOption] = useState('');
    const [openOperations, setOpenOperations] = useState(false);
    const [openSurgeryRooms, setOpenSurgeryRooms] = useState(false);

    const [openMedicalRecord, setOpenMedicalRecord] = useState(false);
    const [openSpecialization, setOpenSpecialization] = useState(false);

    const specializationViewModel = useSpecializationViewModel(specializationService);

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const renderContent = () => {
        switch (selectedOption) {
            case 'ManageUsers':
                return <ManageAccounts />;
            case 'ManageStaff':
                return <ManageStaff />;
            case 'ManagePatients':
                return <ManagePatients />;
            case 'Add Operation Type':
                return <AddOperationType />;
            case 'Manage Operation Types':
                return <ManageOperationTypes />;
            case 'Add Surgery Room':
                return <ManageSurgeryRooms />;
            case 'Manage Surgery Room Types':
                return <ManageSurgeryRoomTypes />;
            case 'Add Allergy':
                return <AddAllergy viewModel={allergyViewModel} />;
            case 'Manage Allergies':
                return <ManageAllergies viewModel={allergyViewModel} />;
            case 'Manage Medical Conditions':
                return <ManageMedicalConditionsView />;
            case 'Add Specialization':
                return <AddSpecialization viewModel={specializationViewModel} />;
            case 'Manage Specializations':
                return <ManageSpecializations viewModel={specializationViewModel} />;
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
                        <h1 className="text-center text-danger py-3">Super Book Admin</h1>
                        <ul className="nav flex-column px-3">

                            {/* Manage Users */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("ManageUsers")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Manage Users <i className="bi bi-person-fill-lock manage-users"></i>
                                </a>
                            </li>
                            {/* Manage Staff */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("ManageStaff")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Manage Staff <i className="bi bi-people manage-staff"></i>
                                </a>
                            </li>

                            {/* Manage Patients */}
                            <li
                                className="nav-item py-2"
                                onClick={() => handleOptionClick("ManagePatients")}
                            >
                                <a href="#" className="nav-link text-white">
                                    Manage Patients <i className="bi bi-person-heart manage-patients"></i>
                                </a>
                            </li>

                            {/* Manage Operations */}
                            <li className="nav-item py-2">
                                <a
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openOperations}
                                    aria-controls="operations-submenu"
                                    onClick={() => setOpenOperations(!openOperations)}
                                >
                                    Operation Types <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </a>
                                <div
                                    className={`collapse ${openOperations ? "show" : ""}`}
                                    id="operations-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Add Operation Type")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Add Operation Type
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Manage Operation Types")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-building-gear sub-item-2"></i> Manage Operation Types
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Manage Surgery Rooms */}
                            <li className="nav-item py-2">
                                <a
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openSurgeryRooms}
                                    aria-controls="rooms-submenu"
                                    onClick={() => setOpenSurgeryRooms(!openSurgeryRooms)}
                                >
                                    Surgery Rooms <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </a>
                                <div
                                    className={`collapse ${openSurgeryRooms ? "show" : ""}`}
                                    id="rooms-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Add Surgery Room")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Add Surgery Room
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Manage Surgery Room Types")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-building-gear sub-item-2"></i> Manage Surgery Room Types
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Manage Medical Record Info */}
                            <li className="nav-item py-2">
                                <a
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openMedicalRecord}
                                    aria-controls="rooms-submenu"
                                    onClick={() => setOpenMedicalRecord(!openMedicalRecord)}
                                >
                                    Medical Record Components <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </a>
                                <div
                                    className={`collapse ${openMedicalRecord ? "show" : ""}`}
                                    id="rooms-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Add Allergy")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Add New Allergy
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Manage Allergies")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Manage Allergies
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Manage Medical Conditions")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Manage Medical Conditions
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>

                            {/* Manage Specializations */}
                            <li className="nav-item py-2">
                                <a
                                    href="#"
                                    className="nav-link text-white"
                                    data-bs-toggle="collapse"
                                    role="button"
                                    aria-expanded={openSpecialization}
                                    aria-controls="rooms-submenu"
                                    onClick={() => setOpenSpecialization(!openSpecialization)}
                                >
                                    Specializations <i className="bi bi-arrow-down-circle-fill down-arrow"></i>
                                </a>
                                <div
                                    className={`collapse ${openSpecialization ? "show" : ""}`}
                                    id="rooms-submenu"
                                >
                                    <ul className="nav flex-column ms-3">
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Add Specialization")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Add New Specialization
                                            </a>
                                        </li>
                                        <li
                                            className="nav-item py-1"
                                            onClick={() => handleOptionClick("Manage Specializations")}
                                        >
                                            <a href="#" className="nav-link text-white inside-option">
                                                <i className="bi bi-clipboard-plus sub-item-1"></i> Manage Specializations
                                            </a>
                                        </li>
                                    </ul>
                                </div>
                            </li>
                        </ul>
                    </div>



                    {/* Display content */}
                    <div className="col-md-9">
                        <div className="p-3">
                            <h1 className="text-center main-title">Welcome, Admin</h1>
                            {renderContent()}
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default AdminPage;