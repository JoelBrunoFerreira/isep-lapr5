import '../../Grid.css';
import './Pages.css';
import { useState } from 'react';
import Logout from "../auth/Logout.jsx";
import Footer from "../layout/Footer.jsx";

function TechnicianPage() {
    const [selectedOption, setSelectedOption] = useState('');

    const handleOptionClick = (option) => {
        setSelectedOption(option);
    };

    return (
        <div>
            <Logout />

            <div className="container-fluid mt-5">
                <div className="row">
                    {/* Sidebar */}
                    <div className="col-md-3 bg-black border-end sidebar-full-height">
                        <h1 className="text-center text-danger">Technician Page</h1>
                        <ul className="list-group">
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 1')}
                            >
                                Option 1
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 2')}
                            >
                                Option 2
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 3')}
                            >
                                Option 3
                            </li>
                            <li
                                className="list-group-item"
                                onClick={() => handleOptionClick ('Option 4')}
                            >
                                Option 4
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
                    <div className="col-md-9">
                        <div className="p-3">
                            {selectedOption ? (
                                <div>
                                    <h4>Content from option: {selectedOption}</h4>
                                    <p>Display content....</p>
                                </div>
                            ) : (
                                <h4>Select an option to see its content.</h4>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
}

export default TechnicianPage;