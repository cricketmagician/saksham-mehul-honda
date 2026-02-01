import React from 'react';
import { Phone, MessageCircle, Bike } from 'lucide-react';
import styles from './StickyActionBar.module.css';

const StickyActionBar = () => {
    return (
        <div className={styles.actionBar}>
            <a href="tel:+917354205099" className={styles.actionButton}>
                <Phone size={20} />
                <span>Call</span>
            </a>
            <a href="https://wa.me/917354205099" className={`${styles.actionButton} ${styles.whatsapp}`}>
                <MessageCircle size={20} />
                <span>WhatsApp</span>
            </a>
            <button className={`${styles.actionButton} ${styles.primary}`}>
                <Bike size={20} />
                <span>Test Ride</span>
            </button>
        </div>
    );
};

export default StickyActionBar;
