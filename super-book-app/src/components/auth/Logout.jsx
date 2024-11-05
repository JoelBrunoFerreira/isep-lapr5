function Logout() {

    const handleLogout = () => {
        // Clear token and redirect User to Home page
        console.log("Logout");
    };

    return (
        <div>
            {/* Navbar */}
            <nav className="navbar fixed-top bg-black bg-dark d-flex justify-content-between align-items-center">
                <span className="navbar-brand d-flex align-items-center ms-3">
                    <img src="/react.svg" alt="React" width="30" height="24" />
                </span>
                <div className="d-flex">
                    <button
                        className="btn btn-outline-danger me-2"
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </nav>
        </div>
    )
}

export default Logout;