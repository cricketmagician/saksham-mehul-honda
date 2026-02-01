import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Check, MessageCircle } from 'lucide-react';
import { bikes } from '../../data/bikes';
import styles from './BikeDetail.module.css';

const BikeDetail = () => {
    const { id } = useParams();
    const bike = bikes.find(b => b.id === parseInt(id || '0'));
    const [selectedColor, setSelectedColor] = useState(bike?.colors?.[0] || null);

    if (!bike) {
        return (
            <div className={styles.notFound}>
                <h2>Bike not found</h2>
                <Link to="/" className={styles.backLink}>Go Home</Link>
            </div>
        );
    }

    return (
        <div className={styles.detailPage}>
            <Link to="/" className={styles.backBtn}>
                <ChevronLeft size={24} />
            </Link>

            {/* Dynamic Header color based on selection for effect */}
            <div className={styles.imageGallery} style={{ background: `radial-gradient(circle at center, ${selectedColor?.hex}20 0%, #f5f5f7 70%)` }}>
                <img src={bike.image} alt={bike.name} className={styles.mainImage} />
                <div className={styles.colorName}>{selectedColor?.name}</div>
            </div>

            <div className={styles.content}>
                <div className={styles.header}>
                    <h1 className={styles.name}>{bike.name}</h1>
                    <span className={styles.type}>{bike.type}</span>
                </div>

                {/* Color Selector */}
                <div className={styles.section}>
                    <h3>Available Colors</h3>
                    <div className={styles.colorGrid}>
                        {bike.colors.map((color, idx) => (
                            <button
                                key={idx}
                                className={`${styles.colorSwatch} ${selectedColor?.name === color.name ? styles.activeSwatch : ''}`}
                                style={{ backgroundColor: color.hex }}
                                onClick={() => setSelectedColor(color)}
                                aria-label={color.name}
                            >
                                {selectedColor?.name === color.name && <Check size={12} color={color.hex === '#FFFFFF' ? 'black' : 'white'} />}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pricing Breakdown */}
                <div className={styles.pricingCard}>
                    <h3>Price Breakdown</h3>
                    <div className={styles.priceRow}>
                        <span>Ex-Showroom Price</span>
                        <strong>{bike.pricing.exShowroom}</strong>
                    </div>
                    <div className={styles.priceRow}>
                        <span>RTO / Registration</span>
                        <span>{bike.pricing.rto}</span>
                    </div>
                    <div className={styles.priceRow}>
                        <span>Insurance (5 Years)</span>
                        <span>{bike.pricing.insurance}</span>
                    </div>
                    <div className={`${styles.priceRow} ${styles.totalRow}`}>
                        <span>On-Road Price (Aprx)</span>
                        <strong>{bike.pricing.onRoad}</strong>
                    </div>
                </div>

                <div className={styles.description}>
                    <p>{bike.description}</p>
                </div>

                <div className={styles.specs}>
                    <h3>Specifications</h3>
                    <div className={styles.specGrid}>
                        <div className={styles.specItem}>
                            <span>Engine</span>
                            <strong>{bike.specs.engine}</strong>
                        </div>
                        <div className={styles.specItem}>
                            <span>Power</span>
                            <strong>{bike.specs.power}</strong>
                        </div>
                        <div className={styles.specItem}>
                            <span>Torque</span>
                            <strong>{bike.specs.torque}</strong>
                        </div>
                        <div className={styles.specItem}>
                            <span>Mileage</span>
                            <strong>{bike.specs.mileage}</strong>
                        </div>
                    </div>
                </div>

                <a
                    href={`https://wa.me/917354205099?text=I am interested in ${bike.name} (On-Road: ${bike.pricing.onRoad})`}
                    className={styles.whatsappBtn}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <MessageCircle size={20} /> Get Best Deal on WhatsApp
                </a>

                <button className={styles.bookBtn}>Book Test Ride</button>
            </div>
        </div>
    );
};

export default BikeDetail;
