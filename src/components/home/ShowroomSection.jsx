import React from 'react';
import styles from './ShowroomSection.module.css';
import { MapPin } from 'lucide-react';

const ShowroomSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.label}>Visit Us</span>
                    <h2>Saksham Mehul Honda</h2>
                    <p className={styles.address}>
                        <MapPin size={18} className={styles.icon} />
                        Shivpur Churcha Main Road, India
                    </p>
                </div>

                <div className={styles.imageWrapper}>
                    <img src="/images/showroom.jpg" alt="Saksham Mehul Honda Showroom" className={styles.image} />
                </div>
            </div>
        </section>
    );
};

export default ShowroomSection;
