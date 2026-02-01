import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import StickyActionBar from './StickyActionBar';
import WhatsAppFab from '../common/WhatsAppFab';
import styles from './Layout.module.css';
import { useEffect } from 'react';

const Layout = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);

    return (
        <div className={styles.appContainer}>
            <Header />
            <main className={styles.mainContent}>
                <Outlet />
            </main>
            <Footer />
            <WhatsAppFab />
            <StickyActionBar />
        </div>
    );
};

export default Layout;
