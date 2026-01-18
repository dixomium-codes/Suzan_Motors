import React from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import '../../styles/HeroSection.css';
import heroBg from '../../assets/hero_bg.png'; // Assuming png from generate_image

const HeroSection = () => {
    return (
        <div className="hero-section" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${heroBg})` }}>
            <div className="container hero-content">
                <h1 className="hero-title">
                    Reliable Motorcycle <span className="text-primary">Spare Parts</span> That Keep You Moving
                </h1>
                <p className="hero-subtitle">
                    Your trusted source for genuine engine parts, brake systems, and accessories in Tanzania.
                    Built for durability, priced for value.
                </p>
                <div className="hero-buttons">
                    <a href="https://wa.me/255XXXXXXXXX" className="btn btn-primary" target="_blank" rel="noreferrer">
                        <FaWhatsapp className="icon-spacing" /> Chat on WhatsApp
                    </a>
                    <Link to="/products" className="btn btn-outline">
                        View Products <FaArrowRight className="icon-spacing-left" />
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;
