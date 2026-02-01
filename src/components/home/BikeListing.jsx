import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { bikes } from '../../data/bikes';
import styles from './BikeListing.module.css';

const BikeListing = () => {
    const navigate = useNavigate();

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2>Our Premium Fleet</h2>
                <a href="/bikes" className={styles.viewAll}>View All <ChevronRight size={18} /></a>
            </div>

            <div className={`${styles.slider} no-scrollbar`}>
                {bikes.map((bike, index) => (
                    <motion.div
                        key={bike.id}
                        className={styles.card}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ delay: index * 0.1, duration: 0.5, ease: "backOut" }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate(`/bikes/${bike.id}`)}
                    >
                        <div className={styles.imageContainer}>
                            <motion.img
                                src={bike.image}
                                alt={bike.name}
                                className={styles.bikeImage}
                                whileHover={{ scale: 1.05 }}
                            />
                        </div>

                        <div className={styles.cardContent}>
                            <div className={styles.headerGroup}>
                                <span className={styles.type}>{bike.type}</span>
                                <h3 className={styles.name}>{bike.name}</h3>
                            </div>

                            <div className={styles.priceGroup}>
                                <span className={styles.price}>{bike.price}</span>
                                <span className={styles.exShowroom}>Ex-showroom</span>
                            </div>

                            <div className={styles.features}>
                                {bike.features.map((feature, idx) => (
                                    <div key={idx} className={styles.feature}>
                                        <feature.icon size={18} className={styles.featureIcon} strokeWidth={1.5} />
                                        <span>{feature.label}</span>
                                    </div>
                                ))}
                            </div>

                            <button className={styles.detailsBtn}>
                                View Details <ArrowRight size={18} />
                            </button>
                        </div>
                    </motion.div>
                ))}
                {/* Spacer for padding at end of list */}
                <div className={styles.spacer} />
            </div>
        </section>
    );
};

export default BikeListing;
