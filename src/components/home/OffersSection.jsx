import React from 'react';
import { offers } from '../../data/bikes';
import { Tag } from 'lucide-react';
import styles from './OffersSection.module.css';

const OffersSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <span className={styles.label}>Exclusive Deals</span>
                    <h2>Current Offers</h2>
                </div>

                <div className={`${styles.slider} no-scrollbar`}>
                    {offers.map(offer => (
                        <div key={offer.id} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <Tag size={24} />
                            </div>
                            <h3>{offer.title}</h3>
                            <p>{offer.description}</p>
                            <span className={styles.badge}>{offer.validTill}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OffersSection;
