import React from 'react';
import { FaCheckCircle, FaTags, FaUserCog, FaTruck } from 'react-icons/fa';
import '../../styles/WhyChooseUs.css';

const features = [
    { id: 1, title: 'Genuine Parts', icon: <FaCheckCircle />, desc: 'We only stock high-quality, authentic spare parts.' },
    { id: 2, title: 'Affordable Prices', icon: <FaTags />, desc: 'Get the best value for your money with our competitive pricing.' },
    { id: 3, title: 'Expert Advice', icon: <FaUserCog />, desc: 'Our team knows motorcycles. Get the right part, every time.' },
    { id: 4, title: 'Reliable Availability', icon: <FaTruck />, desc: 'Stock is always updated so you can get back on the road fast.' },
];

const WhyChooseUs = () => {
    return (
        <section className="why-choose-us section-padding">
            <div className="container">
                <h2 className="section-title">Why Choose Us</h2>
                <div className="features-grid">
                    {features.map((feature) => (
                        <div key={feature.id} className="feature-card">
                            <div className="feature-icon">{feature.icon}</div>
                            <h4 className="feature-title">{feature.title}</h4>
                            <p className="feature-desc">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;
