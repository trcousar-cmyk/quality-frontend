// src/components/Navbar/Navbar.jsx
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import logo from "../../assets/qualityhandslogo.PNG";
import "./Navbar.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`Navbar ${menuOpen ? "nav-overlay" : ""}`}>
      {/* Left group: logo + hamburger (same flex row) */}
      <div className="nav-left">
        <img className="logo" src={logo} alt="Quality Hands Logo" />
        <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          <FontAwesomeIcon
            icon={menuOpen ? faXmark : faBars}
            className="fa-icon"
          />
        </div>
      </div>

      {/* Center / Right links */}
      <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
        <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
        <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
        <li><Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link></li>
        <li><Link to="/pricing" onClick={() => setMenuOpen(false)}>Pricing</Link></li>
        <li><Link to="/sendcase" onClick={() => setMenuOpen(false)}>Send Case</Link></li>
      </ul>

      {/* Desktop “Send a Case” button */}
      <div className="Navbar-right">
        <Link to="/sendcase" className="navbutton">
          Send a Case
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;




