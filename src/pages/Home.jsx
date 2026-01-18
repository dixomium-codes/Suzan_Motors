import React from 'react';
import HeroSection from '../components/home/HeroSection';
import FeaturedCategories from '../components/home/FeaturedCategories';
import WhyChooseUs from '../components/home/WhyChooseUs';

const Home = () => {
    return (
        <div className="home-page">
            <HeroSection />
            <FeaturedCategories />
            <WhyChooseUs />
        </div>
    );
};

export default Home;
