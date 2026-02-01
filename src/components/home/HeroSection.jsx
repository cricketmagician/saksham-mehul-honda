import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import styles from './HeroSection.module.css';

const HeroSection = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.imageWrapper}>
                <motion.img
                    src="/images/honda_hero_cinematic_1769979956317.png"
                    alt="Premium Honda Motorcycle"
                    className={styles.heroImage}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                />
                <div className={styles.overlay} />
            </div>

            <div className={styles.content}>
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <span className={styles.tagline}>Authorized Dealer</span>
                    <h1 className={styles.headline}>Saksham Mehul <br /><span className={styles.brandRed}>Honda</span></h1>
                    <p className={styles.subheadline}>Shivpur Churcha Main Road</p>

                    <div className={styles.ctaGroup}>
                        <button className={styles.primaryBtn}>
                            Book Test Ride
                        </button>
                        <button className={styles.secondaryBtn}>
                            Explore Bikes <ChevronRight size={18} />
                        </button>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
