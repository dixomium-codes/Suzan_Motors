import React from 'react';
import FeaturedCategories from '../components/home/FeaturedCategories';

const Products = () => {
    return (
        <div className="products-page">
            <div className="bg-dark section-padding text-center">
                <h1 className="text-white" style={{ color: 'white' }}>Reliable Spare Parts</h1>
            </div>
            <FeaturedCategories title="Browse Categories" />
        </div>
    );
};

export default Products;
