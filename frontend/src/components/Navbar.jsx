import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();
    const userString = localStorage.getItem("user");
    const user = userString ? JSON.parse(userString) : null;
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const toggleMenu = () => setMenuOpen(!menuOpen);

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">
                    FreelanceHub
                </div>
                <button className="hamburger" onClick={toggleMenu} aria-label="Toggle Menu">
                    {menuOpen ? "✕" : "☰"}
                </button>
                <div className={`nav-menu ${menuOpen ? "open" : ""}`}>
                    <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
                    <Link to="/jobs" onClick={() => setMenuOpen(false)}>Find Work</Link>
                    {user?.role === "recruiter" && <Link to="/post-job" className="hire-link" onClick={() => setMenuOpen(false)}>Hire Freelancers</Link>}
                </div>
                <div className={`nav-right ${menuOpen ? "open" : ""}`}>
                    {user ? (
                        <>
                            <Link to="/dashboard" className="dashboard-link" onClick={() => setMenuOpen(false)}>Dashboard</Link>
                            <button onClick={handleLogout} className="logout-nav-btn">
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
                            <Link to="/register" onClick={() => setMenuOpen(false)}>Register</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
