import { useState } from 'react';
import Login from "../auth/Login.jsx";
import Register from "../auth/Register.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';


function Navbar() {

    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showRegisterModal, setShowRegisterModal] = useState(false);

    const handleLoginClick = () => setShowLoginModal(true);
    const handleCloseLoginModal = () => setShowLoginModal(false);

    const handleRegisterClick = () => setShowRegisterModal(true);
    const handleCloseRegisterModal = () => setShowRegisterModal(false);

    return (
        <div>
            {/* Navbar */}
            <nav className="navbar fixed-top bg-black bg-dark d-flex justify-content-between align-items-center">
                <span className="navbar-brand d-flex align-items-center ms-3">
                    <img src="/react.svg" alt="React" width="30" height="24" />
                </span>
                <div className="d-flex">
                    <button
                        className="btn btn-outline-light me-2"
                        type="button"
                        onClick={handleLoginClick}
                    >
                        Login
                    </button>
                    <button className="btn btn-outline-info me-3"
                            type="button"
                            onClick={handleRegisterClick}
                    >
                        Register
                    </button>
                </div>
            </nav>

            {/* Modals */}
            <Login show={showLoginModal} onClose={handleCloseLoginModal} />
            <Register show={showRegisterModal} onClose={handleCloseRegisterModal} />
        </div>
    );
}

export default Navbar;