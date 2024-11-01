import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {

    // State to control modal visibility
    const [showModal, setShowModal] = useState(false);

    // Function to open the modal
    const handleLoginClick = () => setShowModal(true);

    // Function to close the modal
    const handleCloseModal = () => setShowModal(false);

    return (
        <>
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
                    <button className="btn btn-outline-info me-3" type="button">
                        Register
                    </button>
                </div>
            </nav>

            {showModal && (
                <>
                    <div className="modal-backdrop fade show"></div>

                    {/* Modal */}
                    <div className="modal d-block" tabIndex="-1" style={{ display: 'block' }}>
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h4 className="modal-title text-primary">Login</h4>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={handleCloseModal}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {/* Username and password */}
                                    <form>
                                        <div className="mb-3">
                                            <label htmlFor="username" className="form-label">
                                                Username
                                            </label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="username"
                                                placeholder="Enter your username"
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password" className="form-label">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="password"
                                                placeholder="Enter your password"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={handleCloseModal}
                                    >
                                        Close
                                    </button>
                                    <button type="button" className="btn btn-success">
                                        Login
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}

export default Navbar;