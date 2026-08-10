import "../styles/navbar.css";
import logo from "../assets/logo-dashboard.png";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <header className="navbar">

            {/* LOGO */}

            <Link to="/" className="navbar-logo">

                <img
                    src={logo}
                    alt="INTRIQ Logo"
                    className="navbar-logo-icon"
                />

                <div className="navbar-logo-text">

                    <h2>INTRIQ</h2>

                    <p>AI Interview Platform</p>

                </div>

            </Link>


            {/* NAVIGATION */}

            <nav className="navbar-links">

                <Link to="/features">
                    Features
                </Link>

                <Link to="/how-it-works">
    How it Works
</Link>

                

                <Link to="/about">
    About
</Link>

            </nav>


            {/* BUTTONS */}

            <div className="navbar-buttons">

                <Link
                    to="/login"
                    className="login-btn"
                >
                    Login
                </Link>

                <Link
    to="/signup"
    className="primary-btn"
>
    Get Started →
</Link>

            </div>

        </header>
    );
}

export default Navbar;