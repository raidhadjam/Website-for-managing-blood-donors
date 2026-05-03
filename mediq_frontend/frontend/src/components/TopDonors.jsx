import React from 'react';
import { getBloodColor } from '../utils/constants';

const TopDonors = ({ donors }) => {
    // Calculer le top donneurs par nombre de dons (last_donation récent)
    const sortedByRecent = [...donors].sort((a, b) => {
        if (!a.last_donation) return 1;
        if (!b.last_donation) return -1;
        return new Date(b.last_donation) - new Date(a.last_donation);
    });

    const topRecent = sortedByRecent.slice(0, 10);

    // Calculer le top par ancienneté (plus vieux compte)
    const sortedByOldest = [...donors].sort((a, b) => {
        if (!a.created_at) return 1;
        if (!b.created_at) return -1;
        return new Date(a.created_at) - new Date(b.created_at);
    });

    const topOldest = sortedByOldest.slice(0, 5);

    // Statistique : qui a donné le plus récemment
    const mostRecent = donors.filter(d => d.last_donation).sort((a, b) => new Date(b.last_donation) - new Date(a.last_donation))[0];

    // Pourcentage par groupe
    const total = donors.length;
    const groupStats = {};
    donors.forEach(d => {
        groupStats[d.blood_type] = (groupStats[d.blood_type] || 0) + 1;
    });
    const mostCommonGroup = Object.entries(groupStats).sort((a, b) => b[1] - a[1])[0];

    return (
        <div>
            <div style={styles.statsCards}>
                <div className="card-hover zoom-in" style={styles.statCard}>
                    <div style={styles.statIcon}>🏆</div>
                    <div style={styles.statContent}>
                        <div style={styles.statLabel}>Dernier donneur</div>
                        <div style={styles.statValue}>{mostRecent?.nom || '-'}</div>
                        <div style={styles.statSub}>{mostRecent?.last_donation || 'Aucun don récent'}</div>
                    </div>
                </div>
                <div className="card-hover zoom-in" style={{ ...styles.statCard, animationDelay: '0.1s' }}>
                    <div style={styles.statIcon}>🩸</div>
                    <div style={styles.statContent}>
                        <div style={styles.statLabel}>Groupe le plus fréquent</div>
                        <div style={styles.statValue}>{mostCommonGroup?.[0] || '-'}</div>
                        <div style={styles.statSub}>{mostCommonGroup?.[1] || 0} donneurs</div>
                    </div>
                </div>
                <div className="card-hover zoom-in" style={{ ...styles.statCard, animationDelay: '0.2s' }}>
                    <div style={styles.statIcon}>📅</div>
                    <div style={styles.statContent}>
                        <div style={styles.statLabel}>Total donneurs</div>
                        <div style={styles.statValue}>{total}</div>
                        <div style={styles.statSub}>inscrits</div>
                    </div>
                </div>
            </div>

            <h3 style={styles.sectionTitle}>🏆 Top 10 des derniers donneurs</h3>
            <div style={styles.topList}>
                {topRecent.map((donor, index) => (
                    <div key={donor.id} className="fade-in-left" style={{ ...styles.topItem, animationDelay: `${index * 0.05}s` }}>
                        <div style={styles.topRank}>{index + 1}</div>
                        <div style={styles.topInfo}>
                            <div style={styles.topName}>{donor.nom}</div>
                            <div style={styles.topDetails}>{donor.ville || 'Ville inconnue'}</div>
                        </div>
                        <div style={{ ...styles.topBlood, background: getBloodColor(donor.blood_type) }}>{donor.blood_type}</div>
                        <div style={styles.topDate}>{donor.last_donation || 'Pas encore de don'}</div>
                    </div>
                ))}
            </div>

            <h3 style={{ ...styles.sectionTitle, marginTop: '30px' }}>⭐ Membres fondateurs (les plus anciens)</h3>
            <div style={styles.founderList}>
                {topOldest.map((donor, index) => (
                    <div key={donor.id} className="fade-in-right" style={{ ...styles.founderItem, animationDelay: `${index * 0.1}s` }}>
                        <span style={styles.founderIcon}>⭐</span>
                        <span style={styles.founderName}>{donor.nom}</span>
                        <span style={styles.founderDate}>Inscrit le {new Date(donor.created_at).toLocaleDateString()}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

const styles = {
    statsCards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '15px',
        marginBottom: '30px',
    },
    statCard: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        padding: '20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '15px',
        color: 'white',
    },
    statIcon: {
        fontSize: '40px',
    },
    statContent: {
        flex: 1,
    },
    statLabel: {
        fontSize: '12px',
        opacity: 0.9,
    },
    statValue: {
        fontSize: '18px',
        fontWeight: 'bold',
    },
    statSub: {
        fontSize: '11px',
        opacity: 0.8,
    },
    sectionTitle: {
        fontSize: '18px',
        marginBottom: '15px',
        color: '#2c3e50',
    },
    topList: {
        background: '#f8f9fa',
        borderRadius: '15px',
        overflow: 'hidden',
    },
    topItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        padding: '12px 20px',
        borderBottom: '1px solid #eee',
    },
    topRank: {
        width: '35px',
        height: '35px',
        background: '#e74c3c',
        color: 'white',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 'bold',
    },
    topInfo: {
        flex: 1,
    },
    topName: {
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    topDetails: {
        fontSize: '12px',
        color: '#666',
    },
    topBlood: {
        padding: '4px 12px',
        borderRadius: '20px',
        color: 'white',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    topDate: {
        fontSize: '12px',
        color: '#999',
    },
    founderList: {
        background: '#f8f9fa',
        borderRadius: '15px',
        padding: '15px',
    },
    founderItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px',
        borderBottom: '1px solid #eee',
    },
    founderIcon: {
        fontSize: '20px',
    },
    founderName: {
        flex: 1,
        fontWeight: 'bold',
    },
    founderDate: {
        fontSize: '12px',
        color: '#999',
    },
};

export default TopDonors;