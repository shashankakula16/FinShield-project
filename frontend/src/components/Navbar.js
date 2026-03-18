import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  // ================= LOGOUT =================
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar">

      {/* LOGO */}
      <div className="logo">
        🔰 FinShield
      </div>

      {/* NAV LINKS */}
      <div className="nav-links">

        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/models">Models</Link>

      </div>

      {/* AUTH BUTTONS */}
      <div className="auth-buttons">

        <Link to="/login">
          <button className="btn-outline">Login</button>
        </Link>

        <Link to="/register">
          <button className="btn-glow">Register</button>
        </Link>

        <button className="btn-danger" onClick={handleLogout}>
          Logout
        </button>

      </div>

    </nav>
  );
}

export default Navbar;