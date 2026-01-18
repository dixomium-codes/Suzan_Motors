import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes, FaWhatsapp } from 'react-icons/fa';
import '../../styles/Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          SUZAN<span className="text-primary">MOTORS</span>
        </Link>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <Link to="/" className="nav-links" onClick={closeMenu}>Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/products" className="nav-links" onClick={closeMenu}>Products</Link>
          </li>
          <li className="nav-item">
            <Link to="/about" className="nav-links" onClick={closeMenu}>About Us</Link>
          </li>
          <li className="nav-item">
            <Link to="/contact" className="nav-links" onClick={closeMenu}>Contact</Link>
          </li>
          <li className="nav-item mobile-only">
            <a href="https://wa.me/255XXXXXXXXX" className="btn btn-primary btn-sm" target="_blank" rel="noreferrer">
              <FaWhatsapp className="icon-spacing" /> Chat
            </a>
          </li>
        </ul>

        <div className="nav-cta desktop-only">
          <a href="https://wa.me/255XXXXXXXXX" className="btn btn-primary" target="_blank" rel="noreferrer">
            <FaWhatsapp className="icon-spacing" /> Chat
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
