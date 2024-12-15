function Footer() {
    const date = new Date().getFullYear();
    return (
        <footer className="footer">
            <nav className="navbar fixed-bottom bg-black">
                <div className="container-fluid d-flex flex-column align-items-center text-center text-white">
                    <p className="mb-1">&copy; {date} all rights reserved</p>
                    <p className="mb-0">This App was made with &#10084;&#65039; by the: <strong>Code Warriors!</strong>
                    </p>
                </div>
            </nav>
        </footer>
    )
}

export default Footer;