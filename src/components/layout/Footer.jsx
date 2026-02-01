import React from 'react';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import styles from './Footer.module.css';

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.column}>
                    <h3>Saksham Mehul Honda</h3>
                    <p className={styles.tagline}>Authorized Two-Wheeler Dealer</p>
                    <div className={styles.socials}>
                        <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                        <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                    </div>
                </div>

                <div className={styles.column}>
                    <h4>Quick Links</h4>
                    <ul className={styles.links}>
                        <li><a href="/">Home</a></li>
                        <li><a href="/bikes">Our Bikes</a></li>
                        <li><a href="#book-test-ride">Test Ride</a></li>
                    </ul>
                </div>

                <div className={styles.column}>
                    <h4>Contact</h4>
                    <div className={styles.contactList}>
                        <a href="tel:+917354205099" className={styles.contactItem}>
                            <Phone size={16} /> +91 7354205099
                        </a>
                        <a href="mailto:nihal88758@gmail.com" className={styles.contactItem}>
                            <Mail size={16} /> nihal88758@gmail.com
                        </a>
                        <div className={styles.contactItem}>
                            <MapPin size={16} /> Shivpur Churcha Main Road, India
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.bottom}>
                <p>© 2026 Saksham Mehul Honda. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
