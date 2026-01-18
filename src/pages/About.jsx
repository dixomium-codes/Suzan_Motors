import React from 'react';
import WhyChooseUs from '../components/home/WhyChooseUs';
// Reuse hero styles or add specific about styles inline/new file
// Using inline/utility classes for simplicity as allowed

const About = () => {
    return (
        <div className="about-page">
            <div className="bg-dark section-padding text-center" style={{ padding: '80px 0' }}>
                <div className="container">
                    <h1 className="text-white" style={{ color: 'white', marginBottom: '20px' }}>About Suzan Motors</h1>
                    <p style={{ color: '#ccc', maxWidth: '800px', margin: '0 auto', fontSize: '1.1rem' }}>
                        Your number one partner for motorcycle maintenance and upgrades in Tanzania.
                    </p>
                </div>
            </div>

            <section className="section-padding">
                <div className="container">
                    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                        <h2 className="section-title">Our Mission</h2>
                        <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>
                            At <strong>Suzan Motors</strong>, we are dedicated to keeping you moving. We understand that for mechanics, delivery riders, and motorcycle enthusiasts, a breakdown means lost time and money. That's why we specialize in providing only <span className="text-primary">genuine, high-quality spare parts</span> that you can trust.
                        </p>
                        <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>
                            Founded with a passion for mechanics and a commitment to fair pricing, we have grown to become a reliable supplier in the region. Whether you need engine components, brake systems, or simple accessories, we ensure that every product on our shelves meets strict durability standards.
                        </p>
                    </div>
                </div>
            </section>

            <WhyChooseUs />
        </div>
    );
};

export default About;
