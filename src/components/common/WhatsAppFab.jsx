import React from 'react';
import { MessageCircle } from 'lucide-react';
import styles from './WhatsAppFab.module.css';

const WhatsAppFab = () => {
    return (
        <a
            href="https://wa.me/917354205099?text=Hi, I am interested in buying a Honda bike."
            className={styles.fab}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={32} />
        </a>
    );
};

export default WhatsAppFab;
