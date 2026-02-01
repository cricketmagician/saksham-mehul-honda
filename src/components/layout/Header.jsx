import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Header.module.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.saksham}>Saksham Mehul</span>
          <span className={styles.honda}>Honda</span>
        </Link>

        <nav className={styles.desktopNav}>
          <Link to="/">Home</Link>
          <Link to="/bikes">Bikes</Link>
          <Link to="/offers">Offers</Link>
          <Link to="/finance">Finance</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`${styles.mobileMenu} ${isMenuOpen ? styles.open : ''}`}>
        <nav className={styles.mobileNavLinks}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/bikes" onClick={() => setIsMenuOpen(false)}>Our Bikes</Link>
          <Link to="/offers" onClick={() => setIsMenuOpen(false)}>Exclusive Offers</Link>
          <Link to="/finance" onClick={() => setIsMenuOpen(false)}>Finance Options</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
        </nav>
        <div className={styles.mobileContact}>
          <a href="tel:+917354205099" className={styles.contactItem}>
            <Phone size={20} />
            <span>+91 7354205099</span>
          </a>
          <div className={styles.contactItem}>
            <MapPin size={20} />
            <span>Shivpur Churcha Main Road</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
