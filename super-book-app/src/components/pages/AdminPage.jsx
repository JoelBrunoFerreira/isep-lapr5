import '../../Grid.css';
import './Pages.css';
import { useState } from 'react';
import Logout from "../auth/Logout.jsx";
import ManageStaff from "../admin/ManageStaff.jsx";
import ManagePatients from "../admin/ManagePatients.jsx";
import ManageAccounts from "../admin/ManageAccounts.jsx";

function AdminPage() {
    const [selectedOption, setSelectedOption] = useState('');

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    const renderContent = () => {
        switch (selectedOption) {
            case 'Option 1':
                return <ManageAccounts />;
            case 'Option 2':
                return <ManagePatients />;
            case 'Option 3':
                return <ManageStaff />;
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
                    <div className="col-md-2 bg-black border-end sidebar-full-height">
                        <h1 className="text-center text-danger">Admin Page</h1>
                        <ul className="list-group">
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 1')}
                            >
                                Manage Accounts
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 2')}
                            >
                                Manage Patients
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 3')}
                            >
                                Manage Staff
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 4')}
                            >
                                Manage Operations
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 5')}
                            >
                                Option 5
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 6')}
                            >
                                Option 6
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 7')}
                            >
                                Option 7
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 8')}
                            >
                                Option 8
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 9')}
                            >
                                Option 9
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 10')}
                            >
                                Option 10
                            </li>

                        </ul>
                    </div>

                    {/* Display content */}
                    <div className="col-md-10">
                        <div className="p-3">
                            {renderContent ()}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default AdminPage;