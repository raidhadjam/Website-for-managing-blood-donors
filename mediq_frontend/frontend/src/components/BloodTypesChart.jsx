import React from 'react';
import { getBloodColor } from '../utils/constants';

const BloodTypesChart = ({ stats, donors }) => {
    const total = donors.length;
    const maxCount = Math.max(...stats.map(s => s.count), 1);

    return (
        <div>
            <h3 style={styles.title}>📊 Répartition des groupes sanguins</h3>

            <div style={styles.chartContainer}>
                {stats.map((s, index) => {
                    const percentage = (s.count / total) * 100;
                    return (
                        <div key={s.blood_type} className="fade-in-left" style={{ ...styles.chartItem, animationDelay: `${index * 0.1}s` }}>
                            <div style={styles.chartLabel}>
                                <span style={{ ...styles.bloodCircle, background: getBloodColor(s.blood_type) }}>{s.blood_type}</span>
                                <span style={styles.chartCount}>{s.count} donneurs</span>
                                <span style={styles.chartPercent}>{percentage.toFixed(1)}%</span>
                            </div>
                            <div style={styles.chartBarContainer}>
                                <div className="chart-bar" style={{ ...styles.chartBar, width: `${percentage}%`, background: getBloodColor(s.blood_type) }}>
                                    <span style={styles.chartBarValue}>{s.count}</span>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Donut Chart simplifié */}
            <div style={styles.donutContainer}>
                <h4 style={styles.subtitle}>Visualisation circulaire</h4>
                <div style={styles.donutWrapper}>
                    {stats.map((s, index) => {
                        const percentage = (s.count / total) * 360;
                        return (
                            <div key={s.blood_type} style={styles.donutSegment}>
                                <div style={{ ...styles.donutColor, background: getBloodColor(s.blood_type), width: `${percentage / 3.6}%` }}></div>
                                <span style={styles.donutLabel}>{s.blood_type} ({s.count})</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const styles = {
    title: {
        fontSize: '20px',
        marginBottom: '25px',
        color: '#2c3e50',
    },
    chartContainer: {
        marginBottom: '30px',
    },
    chartItem: {
        marginBottom: '15px',
    },
    chartLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '8px',
    },
    bloodCircle: {
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        fontWeight: 'bold',
    },
    chartCount: {
        flex: 1,
        fontSize: '14px',
        color: '#666',
    },
    chartPercent: {
        fontSize: '14px',
        fontWeight: 'bold',
        color: '#e74c3c',
    },
    chartBarContainer: {
        flex: 1,
        height: '35px',
        background: '#f0f0f0',
        borderRadius: '20px',
        overflow: 'hidden',
    },
    chartBar: {
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingRight: '10px',
        color: 'white',
        fontWeight: 'bold',
        transition: 'width 1s ease-out',
    },
    chartBarValue: {
        fontSize: '12px',
    },
    donutContainer: {
        marginTop: '30px',
        padding: '20px',
        background: '#f8f9fa',
        borderRadius: '15px',
    },
    subtitle: {
        fontSize: '16px',
        marginBottom: '15px',
        color: '#2c3e50',
    },
    donutWrapper: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: '10px',
    },
    donutSegment: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        flex: '1 1 150px',
    },
    donutColor: {
        height: '20px',
        borderRadius: '10px',
    },
    donutLabel: {
        fontSize: '13px',
        color: '#555',
    },
};

export default BloodTypesChart;