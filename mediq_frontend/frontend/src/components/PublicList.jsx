import React from 'react';

const PublicList = ({ donors, loading }) => {
    if (loading) {
        return (
            <div style={{
                background: 'white',
                borderRadius: '15px',
                padding: '40px',
                textAlign: 'center',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
            }}>
                <p>Chargement des donneurs...</p>
            </div>
        );
    }

    return (
        <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '25px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
            <h3 style={{ marginBottom: '20px', color: '#2c3e50' }}>
                📋 Derniers donneurs inscrits
            </h3>

            {donors.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#999', padding: '40px' }}>
                    Aucun donneur enregistré. Soyez le premier !
                </p>
            ) : (
                <div>
                    {donors.slice(0, 10).map((donor, index) => (
                        <div
                            key={donor.id}
                            style={{
                                padding: '15px',
                                borderBottom: index === donors.slice(0, 10).length - 1 ? 'none' : '1px solid #eee',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                flexWrap: 'wrap',
                                gap: '10px'
                            }}
                        >
                            <div>
                                <strong style={{ fontSize: '16px' }}>{donor.nom}</strong>
                            </div>
                            <div>
                                <span style={{
                                    background: '#f0f0f0',
                                    padding: '4px 12px',
                                    borderRadius: '20px',
                                    color: '#e74c3c',
                                    fontWeight: 'bold',
                                    marginRight: '10px'
                                }}>
                                    {donor.blood_type}
                                </span>
                                <span style={{ color: '#666' }}>
                                    {donor.ville || 'Ville inconnue'}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {donors.length > 10 && (
                <p style={{ textAlign: 'center', marginTop: '15px', color: '#999', fontSize: '14px' }}>
                    + {donors.length - 10} autres donneurs
                </p>
            )}
        </div>
    );
};

export default PublicList;