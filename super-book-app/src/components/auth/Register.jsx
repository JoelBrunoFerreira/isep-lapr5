import '../rgpd/Rgpd.css';
import { useState } from 'react';
import Login from './Login';
import PrivacyPolicy from "../rgpd/PrivacyPolicy.jsx";

function Register(props) {
    const { show, onClose } = props;
    const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [showLoginModal, setShowLoginModal] = useState(false);
    const [showRGPDModal, setShowRGPDModal] = useState(false);

    const [terms, setTerms] = useState({
        platform: false,
        healthcare: false,
        management: false,
        contact: false,
    });

    const allTermsAccepted = Object.values(terms).every(Boolean);

    const handleRegister = async () => {
        setError(null);
        setSuccess(null);

        if (!allTermsAccepted) {
            setError("You must accept all terms and conditions to register.");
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
                setTerms({ platform: false, healthcare: false, management: false, contact: false });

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

    const handleTermsChange = (term) => {
        setTerms((prev) => ({
            ...prev,
            [term]: !prev[term],
        }));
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
                                                onChange={(e) => setName (e.target.value)}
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
                                                onChange={(e) => setPhone (e.target.value)}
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
                                                onChange={(e) => setEmail (e.target.value)}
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
                                                onChange={(e) => setPassword (e.target.value)}
                                                required
                                            />
                                        </div>
                                        {/* Privacy Policy Modal */}
                                        <div
                                            className="terms-and-conditions"
                                            onClick={() => setShowRGPDModal (true)}
                                        >
                                            Please read our <strong>Privacy Policy</strong> and accept the terms and
                                            conditions
                                            in order to be able to register in our application.
                                        </div>
                                        <hr/>
                                        {/* Checkbox */}
                                        <div style={{maxHeight: '130px', overflowY: 'scroll'}}>
                                            <div className="form-check mb-3">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="platform"
                                                    checked={terms.platform}
                                                    onChange={() => handleTermsChange ('platform')}
                                                />
                                                <label className="form-check-label" htmlFor="platform">
                                                    <strong>Registo na Plataforma</strong>
                                                </label>
                                                <p className="terms-text" data-testid="plataforma">No caso dos registos de utilizador, para
                                                    proporcionar acesso e
                                                    utilização
                                                    da plataforma digital
                                                    SuperBook.</p>
                                            </div>
                                            <div className="form-check mb-3">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="healthcare"
                                                    checked={terms.healthcare}
                                                    onChange={() => handleTermsChange ('healthcare')}
                                                />
                                                <label className="form-check-label" htmlFor="healthcare">
                                                    <strong>Prestação de Cuidados de Saúde</strong>
                                                </label>
                                                <p className="terms-text" data-testid="health">De forma a podermos prestar os nossos
                                                    serviços, utilizamos os
                                                    dados
                                                    pessoais para efeitos de medicina
                                                    preventiva,
                                                    marcação de consultas, marcação de exames, acesso ao historial
                                                    médico,
                                                    diagnóstico e marcação de
                                                    cirurgias.</p>
                                            </div>
                                            <div className="form-check mb-3">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="management"
                                                    checked={terms.management}
                                                    onChange={() => handleTermsChange ('management')}
                                                />
                                                <label className="form-check-label" htmlFor="management">
                                                    <strong>Gestão de Sistemas e Serviços Hospitalares</strong>
                                                </label>
                                                <p className="terms-text" data-testid="gestao">Processamento de dados para operações
                                                    administrativas, como
                                                    acesso à
                                                    ficha do paciente e recuperação de
                                                    palavra-passe do utilizador.</p>
                                            </div>
                                            <div className="form-check mb-3">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id="contact"
                                                    checked={terms.contact}
                                                    onChange={() => handleTermsChange ('contact')}
                                                />
                                                <label className="form-check-label" htmlFor="contact">
                                                    <strong>Contacto</strong>
                                                </label>
                                                <p className="terms-text" data-testid="contact">De forma a o podermos contactar, por e-mail ou
                                                    por telefone, para
                                                    fins
                                                    relacionados com a prestação do serviço de saúde. Não existem
                                                    quaisquer contactos com a finalidade de marketing por parte da
                                                    SuperBook.</p>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={onClose}>
                                        Close
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={handleRegister}
                                        disabled={!allTermsAccepted}
                                    >
                                        Register
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {showLoginModal && (
                <Login
                    show={showLoginModal}
                    onClose={() => setShowLoginModal (false)}
                />
            )}

            {showRGPDModal && (
                <div>
                    <div className="modal-backdrop fade show"></div>
                    <div className="modal d-block" tabIndex="-1" style={{display: 'block'}}>
                        <div className="modal-dialog modal-lg modal-dialog-centered">
                            <div className="modal-content">
                                <div className="modal-header">
                                <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowRGPDModal(false)}
                                    ></button>
                                </div>
                                <div className="modal-body">
                                    <PrivacyPolicy />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default Register;
