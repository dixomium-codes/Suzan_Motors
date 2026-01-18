import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaTwitter, FaInstagram, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import '../../styles/Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-col">
                        <h3 className="footer-logo">SUZAN<span className="text-primary">MOTORS</span></h3>
                        <p className="footer-desc">
                            Reliable motorcycle spare parts that keep you moving.
                            We provide genuine quantity parts for all major brands.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><FaFacebookF /></a>
                            <a href="#" className="social-icon"><FaInstagram /></a>
                            <a href="#" className="social-icon"><FaTwitter /></a>
                        </div>
                    </div>

                    <div className="footer-col">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/about">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-col">
                        <h4>Contact Info</h4>
                        <ul className="contact-info">
                            <li><FaMapMarkerAlt className="icon" /> Dar es Salaam, Tanzania</li>
                            <li><FaPhoneAlt className="icon" /> +255 123 456 789</li>
                            <li><FaEnvelope className="icon" /> info@suzanmoto.com</li>
                        </ul>
                        <a href="https://wa.me/255XXXXXXXXX" className="btn btn-primary btn-sm mt-1" target="_blank" rel="noreferrer">
                            <FaWhatsapp className="icon-spacing" /> Chat on WhatsApp
                        </a>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Suzan Motors. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
