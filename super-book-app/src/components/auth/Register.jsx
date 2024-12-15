import { useState } from 'react';
import Login from './Login';

function Register(props) {
    const { show, onClose } = props;
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [acceptTerms, setAcceptTerms] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [showLoginModal, setShowLoginModal] = useState(false);

    const handleRegister = async () => {
        setError(null);
        setSuccess(null);

        if (!acceptTerms) {
            setError("You must accept the terms and conditions to register.");
            return;
        }

        try {
            const response = await fetch(`${apiBaseUrl}/account/register-Patient`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name,
                    phoneNumber: phone,
                    email,
                    password
                })
            });

            if (response.ok) {
                setSuccess("Registration successful! You can now log in.");
                setName('');
                setPhone('');
                setEmail('');
                setPassword('');
                setAcceptTerms(false);

                setShowLoginModal(true);
            } else {
                const errorData = await response.json();
                setError(errorData.message || "Registration failed");
            }
        } catch (error) {
            console.error("Network error", error);
            setError("Network error or server issue.");
        }
    };

    return (
        <>
            {show && !showLoginModal && (
                <div>
                    <div className="modal-backdrop fade show"></div>
                    <div className="modal d-block" tabIndex="-1" style={{ display: 'block' }}>
                        <div className="modal-dialog modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h4 className="modal-title text-primary">Register</h4>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={onClose}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    {/* Display error or success messages */}
                                    {error && <div className="alert alert-danger">{error}</div>}
                                    {success && <div className="alert alert-success">{success}</div>}

                                    <form>
                                        <div className="mb-3">
                                            <label htmlFor="name" className="form-label">Name</label>
                                            <input
                                                type="text"
                                                className="form-control"
                                                id="name"
                                                placeholder="Enter your name"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="phone" className="form-label">Phone Number</label>
                                            <input
                                                type="tel"
                                                className="form-control"
                                                id="phone"
                                                placeholder="Enter your phone number"
                                                value={phone}
                                                onChange={(e) => setPhone(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="email" className="form-label">Email</label>
                                            <input
                                                type="email"
                                                className="form-control"
                                                id="email"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="mb-3">
                                            <label htmlFor="password" className="form-label">Password</label>
                                            <input
                                                type="password"
                                                className="form-control"
                                                id="password"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="form-check mb-3">
                                            <input
                                                type="checkbox"
                                                className="form-check-input"
                                                id="acceptTerms"
                                                checked={acceptTerms}
                                                onChange={(e) => setAcceptTerms(e.target.checked)}
                                            />
                                            <label className="form-check-label" htmlFor="acceptTerms">
                                                I accept the terms and conditions
                                            </label>
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={onClose}>
                                        Close
                                    </button>
                                    <button type="button" className="btn btn-success" onClick={handleRegister}>
                                        Register
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Login Modal */}
            {showLoginModal && (
                <Login
                    show={showLoginModal}
                    onClose={() => setShowLoginModal(false)}
                />
            )}
        </>
    );
}

export default Register;
