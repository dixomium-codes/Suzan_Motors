import React from 'react';
import { Link } from 'react-router-dom';
import { FaCogs, FaCompactDisc, FaLink, FaBolt, FaOilCan, FaMotorcycle } from 'react-icons/fa';
import '../../styles/FeaturedCategories.css';

const categories = [
    { id: 1, name: 'Engine Parts', icon: <FaCogs />, desc: 'Pistons, valves, gaskets, and complete engine blocks.' },
    { id: 2, name: 'Brake Systems', icon: <FaCompactDisc />, desc: 'Pads, discs, master cylinders, and brake fluids.' },
    { id: 3, name: 'Chains & Sprockets', icon: <FaLink />, desc: 'High-durability chains and precision sprockets.' },
    { id: 4, name: 'Electrical Parts', icon: <FaBolt />, desc: 'Batteries, plugs, lights, and wiring harnesses.' },
    { id: 5, name: 'Oils & Lubricants', icon: <FaOilCan />, desc: 'Engine oils, coolants, and maintenance sprays.' },
    { id: 6, name: 'Accessories', icon: <FaMotorcycle />, desc: 'Helmets, aesthetics, and rider gear.' },
];

const FeaturedCategories = ({ title = "Our Products" }) => {
    return (
        <section className="categories-section section-padding">
            <div className="container">
                <h2 className="section-title">{title}</h2>
                <div className="categories-grid">
                    {categories.map((cat) => (
                        <Link to="/products" key={cat.id} className="category-card">
                            <div className="category-icon">{cat.icon}</div>
                            <h3 className="category-name">{cat.name}</h3>
                            <p className="category-desc">{cat.desc}</p>
                        </Link>
                    ))}
                </div>
                <div className="text-center mt-2">
                    <Link to="/products" className="btn btn-primary">View All Products</Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCategories;
