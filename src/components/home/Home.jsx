import React from 'react';
import HeroSection from './HeroSection';
import BikeListing from './BikeListing';
import ShowroomSection from './ShowroomSection';
import TestRideForm from './TestRideForm';
import OffersSection from './OffersSection';
import FinanceSection from './FinanceSection';
import styles from './Home.module.css';

const Home = () => {
    return (
        <div className={styles.home}>
            <HeroSection />
            <OffersSection />
            <BikeListing />
            <FinanceSection />
            <ShowroomSection />
            <TestRideForm />
        </div>
    );
};

export default Home;
