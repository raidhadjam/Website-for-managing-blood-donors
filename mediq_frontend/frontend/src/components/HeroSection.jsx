import React from 'react';

const HeroSection = () => {
    return (
        <div className="fade-in-up" style={styles.hero}>
            <div className="float-animation" style={styles.heroIcon}>🩸</div>
            <h2 style={styles.heroTitle}>Donner son sang, c'est donner la vie</h2>
            <p style={styles.heroSubtitle}>
                Chaque don peut sauver jusqu'à 3 vies. Rejoignez notre communauté de donneurs engagés.
            </p>
            <div style={styles.heroStats}>
                <div className="zoom-in" style={styles.statItem}>
                    <span style={styles.statNumber}>+5000</span>
                    <span>Vies sauvées</span>
                </div>
                <div className="zoom-in" style={{ ...styles.statItem, animationDelay: '0.2s' }}>
                    <span style={styles.statNumber}>+1500</span>
                    <span>Donneurs actifs</span>
                </div>
                <div className="zoom-in" style={{ ...styles.statItem, animationDelay: '0.4s' }}>
                    <span style={styles.statNumber}>24/7</span>
                    <span>Urgences couvertes</span>
                </div>
            </div>
        </div>
    );
};

const styles = {
    hero: {
        textAlign: 'center',
        padding: '60px 30px',
        background: 'linear-gradient(135deg, rgba(231,76,60,0.1) 0%, rgba(155,89,182,0.1) 100%)',
        borderRadius: '30px',
        marginBottom: '30px',
    },
    heroIcon: {
        fontSize: '70px',
        marginBottom: '20px',
    },
    heroTitle: {
        fontSize: '32px',
        color: '#e74c3c',
        marginBottom: '15px',
    },
    heroSubtitle: {
        fontSize: '18px',
        color: '#666',
        marginBottom: '30px',
    },
    heroStats: {
        display: 'flex',
        justifyContent: 'center',
        gap: '40px',
        flexWrap: 'wrap',
    },
    statItem: {
        textAlign: 'center',
        padding: '15px 25px',
        background: 'white',
        borderRadius: '15px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    },
    statNumber: {
        display: 'block',
        fontSize: '28px',
        fontWeight: 'bold',
        color: '#e74c3c',
    },
};

export default HeroSection;