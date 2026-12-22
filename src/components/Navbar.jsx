import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    let user = null;

    try {
        user = JSON.parse(
            sessionStorage.getItem("loggedInStudent")
        );
    } catch (error) {
        user = null;
    }

    const role = user?.role || "student";

    const closeMenu = () => {
        setMenuOpen(false);
    };

    const handleGetStarted = () => {
        closeMenu();
        navigate("/register");
    };

    const handleLogin = () => {
        closeMenu();
        navigate("/login");
    };

    const handleLogout = () => {
        sessionStorage.removeItem("loggedInStudent");
        closeMenu();
        navigate("/login", { replace: true });
    };

    const openAdminTab = (tab) => {
        closeMenu();
        navigate(`/admin-dashboard?tab=${tab}`);
    };

    return (
        <nav className="navbar">

            {/* Logo */}
            <Link
                to="/"
                className="nav-logo"
                onClick={closeMenu}
            >
                <img
                    src={logo}
                    alt="EduRestart - A Second Chance to Learn"
                />
            </Link>

            {/* Mobile Menu Button */}
            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                {menuOpen ? "✕" : "☰"}
            </button>

            {/* Navigation Links */}
            <div className={`nav-links ${menuOpen ? "active" : ""}`}>

                <Link to="/" onClick={closeMenu}>
                    Home
                </Link>

                {/* Guest Navigation */}
                {!user && (
                    <>
                        <Link to="/#about" onClick={closeMenu}>
                            About
                        </Link>

                        <Link to="/courses" onClick={closeMenu}>
                            Courses
                        </Link>

                        <Link to="/scholarships" onClick={closeMenu}>
                            Scholarships
                        </Link>

                        <Link to="/#contact" onClick={closeMenu}>
                            Contact
                        </Link>

                        <button
                            className="nav-button"
                            onClick={handleGetStarted}
                        >
                            Register
                        </button>

                        <button
                            className="login-nav-btn"
                            onClick={handleLogin}
                        >
                            Login
                        </button>
                    </>
                )}

                {/* Admin Navigation */}
                {user && role === "admin" && (
                    <>
                        <button
                            className="admin-nav-link"
                            onClick={() => openAdminTab("dashboard")}
                        >
                            Admin Dashboard
                        </button>

                        <button
                            className="admin-nav-link"
                            onClick={() => openAdminTab("students")}
                        >
                            Manage Students
                        </button>

                        <button
                            className="admin-nav-link"
                            onClick={() => openAdminTab("courses")}
                        >
                            Manage Courses
                        </button>

                        <button
                            className="admin-nav-link"
                            onClick={() => openAdminTab("scholarships")}
                        >
                            Scholarships
                        </button>

                        <span className="nav-user-name">
                            Admin: {user.fullName}
                        </span>

                        <button
                            className="login-nav-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}

                {/* Student Navigation */}
                {user && role !== "admin" && (
                    <>
                        <Link to="/#about" onClick={closeMenu}>
                            About
                        </Link>

                        <Link to="/courses" onClick={closeMenu}>
                            Courses
                        </Link>

                        <Link to="/scholarships" onClick={closeMenu}>
                            Scholarships
                        </Link>

                        <Link to="/assessment" onClick={closeMenu}>
                            Assessment
                        </Link>

                        <Link to="/dashboard" onClick={closeMenu}>
                            Dashboard
                        </Link>

                        <Link to="/recommendations" onClick={closeMenu}>
                            Recommendations
                        </Link>

                        <Link to="/saved" onClick={closeMenu}>
                            Saved Courses
                        </Link>

                        <Link to="/#contact" onClick={closeMenu}>
                            Contact
                        </Link>

                        <span className="nav-user-name">
                            {user.fullName}
                        </span>

                        <button
                            className="login-nav-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                )}

            </div>
        </nav>
    );
}

export default Navbar;
