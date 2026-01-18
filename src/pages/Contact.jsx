import React from 'react';
import { FaWhatsapp, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="bg-dark section-padding text-center">
                <h1 className="text-white" style={{ color: 'white' }}>Contact Us</h1>
                <p style={{ color: '#ccc', marginTop: '10px' }}>We are here to help you find the right parts.</p>
            </div>

            <div className="container section-padding">
                <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>

                    <div className="contact-info-card" style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '4px', textAlign: 'center' }}>
                        <FaWhatsapp style={{ fontSize: '3rem', color: '#25D366', marginBottom: '20px' }} />
                        <h3>WhatsApp Us</h3>
                        <p style={{ marginBottom: '20px', color: '#666' }}>Chat with us directly for instant price quotes and availability.</p>
                        <a href="https://wa.me/255XXXXXXXXX" className="btn btn-primary" target="_blank" rel="noreferrer">
                            Chat Now
                        </a>
                    </div>

                    <div className="contact-info-card" style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '4px', textAlign: 'center' }}>
                        <FaPhoneAlt style={{ fontSize: '3rem', color: '#E31C25', marginBottom: '20px' }} />
                        <h3>Call Us</h3>
                        <p style={{ marginBottom: '20px', color: '#666' }}>Speak to our expert mechanics.</p>
                        <p className="text-primary" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>+255 123 456 789</p>
                    </div>

                    <div className="contact-info-card" style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '4px', textAlign: 'center' }}>
                        <FaMapMarkerAlt style={{ fontSize: '3rem', color: '#E31C25', marginBottom: '20px' }} />
                        <h3>Visit Our Shop</h3>
                        <p style={{ marginBottom: '20px', color: '#666' }}>Kariakoo / Ilala, Dar es Salaam</p>
                        <p style={{ color: '#666' }}>Near [Landmark]</p>
                    </div>

                    <div className="contact-info-card" style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '4px', textAlign: 'center' }}>
                        <FaClock style={{ fontSize: '3rem', color: '#E31C25', marginBottom: '20px' }} />
                        <h3>Business Hours</h3>
                        <p style={{ marginBottom: '5px', color: '#666' }}>Mon - Sat: 8:00 AM - 6:00 PM</p>
                        <p style={{ color: '#666' }}>Sunday: Closed</p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
