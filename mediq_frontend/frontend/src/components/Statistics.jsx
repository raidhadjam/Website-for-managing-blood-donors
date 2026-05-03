import React, { useEffect, useState } from 'react';
import { donorAPI } from '../services/api';

const Statistics = () => {
    const [stats, setStats] = useState([]);
    const [total, setTotal] = useState(0);

    useEffect(() => {
        loadStats();
    }, []);

    const loadStats = async () => {
        try {
            const response = await donorAPI.getStats();
            setStats(response.data);
            const sum = response.data.reduce((acc, curr) => acc + curr.count, 0);
            setTotal(sum);
        } catch (error) {
            console.error('Erreur chargement stats:', error);
        }
    };

    const getColor = (bloodType) => {
        const colors = {
            'A+': '#2ecc71',
            'A-': '#27ae60',
            'B+': '#3498db',
            'B-': '#2980b9',
            'AB+': '#9b59b6',
            'AB-': '#8e44ad',
            'O+': '#e74c3c',
            'O-': '#c0392b'
        };
        return colors[bloodType] || '#95a5a6';
    };

    return (
        <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '15px',
            padding: '20px',
            marginBottom: '20px',
            color: 'white'
        }}>
            <h3 style={{ marginBottom: '15px', textAlign: 'center' }}>
                📊 Statistiques des donneurs
            </h3>

            <div style={{ textAlign: 'center', marginBottom: '20px' }}>
                <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>{total}</span>
                <span style={{ fontSize: '1rem', marginLeft: '10px' }}>donneurs total</span>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))',
                gap: '10px'
            }}>
                {stats.map(stat => (
                    <div
                        key={stat.blood_type}
                        style={{
                            background: 'rgba(255,255,255,0.2)',
                            borderRadius: '10px',
                            padding: '10px',
                            textAlign: 'center'
                        }}
                    >
                        <div style={{
                            background: getColor(stat.blood_type),
                            width: '40px',
                            height: '40px',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            margin: '0 auto 8px',
                            fontWeight: 'bold'
                        }}>
                            {stat.blood_type}
                        </div>
                        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>
                            {stat.count}
                        </div>
                        <div style={{ fontSize: '12px', opacity: 0.9 }}>
                            donneurs
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Statistics;