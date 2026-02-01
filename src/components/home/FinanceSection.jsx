import React from 'react';
import { Calculator, Percent, Landmark } from 'lucide-react';
import styles from './FinanceSection.module.css';

const FinanceSection = () => {
    return (
        <section className={styles.section}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <span className={styles.label}>Easy Finance</span>
                    <h2>Drive Home Your Dream</h2>
                    <p>Flexible EMI options with minimum documentation.</p>

                    <div className={styles.features}>
                        <div className={styles.featureItem}>
                            <Percent size={20} className={styles.icon} />
                            <div>
                                <strong>Low Interest</strong>
                                <span>Starting @ 6.99%</span>
                            </div>
                        </div>
                        <div className={styles.featureItem}>
                            <Calculator size={20} className={styles.icon} />
                            <div>
                                <strong>Min Down Payment</strong>
                                <span>₹ 2,999 Only</span>
                            </div>
                        </div>
                        <div className={styles.featureItem}>
                            <Landmark size={20} className={styles.icon} />
                            <div>
                                <strong>Instant Approval</strong>
                                <span>Banking Partners</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.card}>
                    <div className={styles.emiHeader}>
                        <span>Estimated EMI</span>
                        <h3>₹ 2,499<small>/mo</small></h3>
                    </div>
                    <div className={styles.sliderMock}>
                        <div className={styles.sliderTrack}>
                            <div className={styles.sliderFill}></div>
                            <div className={styles.sliderThumb}></div>
                        </div>
                        <div className={styles.sliderLabels}>
                            <span>12 Months</span>
                            <span>36 Months</span>
                        </div>
                    </div>
                    <button className={styles.checkBtn}>Check Eligibility</button>
                </div>
            </div>
        </section>
    );
};

export default FinanceSection;
