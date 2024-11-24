import logo from '../../assets/app_main_logo.png';

function Logo() {
    return (
        <div className="brandLogo">
            <img src={logo} className="img-fluid" alt="App Logo"/>
        </div>
    )
}

export default Logo;