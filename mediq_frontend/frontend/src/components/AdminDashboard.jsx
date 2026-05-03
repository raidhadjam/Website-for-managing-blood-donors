import React, { useState } from 'react';
import { BLOOD_TYPES } from '../utils/constants';

const AdminDashboard = ({ donors, stats, onDelete, onRefresh }) => {
    const [search, setSearch] = useState('');
    const [filterBlood, setFilterBlood] = useState('');
    const [editingDonor, setEditingDonor] = useState(null);

    const filteredDonors = donors.filter(donor => {
        const matchesSearch = donor.nom.toLowerCase().includes(search.toLowerCase()) ||
            donor.email.toLowerCase().includes(search.toLowerCase());
        const matchesBlood = filterBlood === '' || donor.blood_type === filterBlood;
        return matchesSearch && matchesBlood;
    });

    return (
        <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '25px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
            <div style={{
                background: '#f8f9fa',
                borderRadius: '10px',
                padding: '15px',
                marginBottom: '20px'
            }}>
                <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>
                    📊 Statistiques par groupe sanguin
                </h3>
                <div style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap'
                }}>
                    {stats.map(stat => (
                        <span
                            key={stat.blood_type}
                            style={{
                                background: '#3498db',
                                color: 'white',
                                padding: '5px 12px',
                                borderRadius: '20px',
                                fontSize: '14px'
                            }}
                        >
                            {stat.blood_type}: {stat.count}
                        </span>
                    ))}
                </div>
            </div>

            <div style={{
                display: 'flex',
                gap: '15px',
                marginBottom: '20px',
                flexWrap: 'wrap'
            }}>
                <input
                    type="text"
                    placeholder="🔍 Rechercher par nom ou email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{
                        flex: 2,
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '8px',
                        fontSize: '14px'
                    }}
                />
                <select
                    value={filterBlood}
                    onChange={(e) => setFilterBlood(e.target.value)}
                    style={{
                        flex: 1,
                        padding: '10px',
                        border: '1px solid #ddd',
                        borderRadius: '8px'
                    }}
                >
                    <option value="">Tous groupes</option>
                    {BLOOD_TYPES.map(type => (
                        <option key={type}>{type}</option>
                    ))}
                </select>
                <button
                    onClick={onRefresh}
                    style={{
                        background: '#3498db',
                        color: 'white',
                        border: 'none',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        cursor: 'pointer'
                    }}
                >
                    🔄 Rafraîchir
                </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table style={{
                    width: '100%',
                    borderCollapse: 'collapse'
                }}>
                    <thead>
                        <tr style={{
                            background: '#f8f9fa',
                            borderBottom: '2px solid #dee2e6'
                        }}>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Nom</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Groupe</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Téléphone</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Ville</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Dernier don</th>
                            <th style={{ padding: '12px', textAlign: 'center' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredDonors.map(donor => (
                            <tr key={donor.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                                <td style={{ padding: '12px' }}>{donor.nom}</td>
                                <td style={{ padding: '12px' }}>{donor.email}</td>
                                <td style={{ padding: '12px' }}>
                                    <span style={{
                                        color: '#e74c3c',
                                        fontWeight: 'bold'
                                    }}>
                                        {donor.blood_type}
                                    </span>
                                </td>
                                <td style={{ padding: '12px' }}>{donor.phone || '-'}</td>
                                <td style={{ padding: '12px' }}>{donor.ville || '-'}</td>
                                <td style={{ padding: '12px' }}>{donor.last_donation || '-'}</td>
                                <td style={{ padding: '12px', textAlign: 'center' }}>
                                    <button
                                        onClick={() => onDelete(donor.id)}
                                        style={{
                                            background: '#e74c3c',
                                            color: 'white',
                                            border: 'none',
                                            padding: '5px 15px',
                                            borderRadius: '5px',
                                            cursor: 'pointer',
                                            fontSize: '14px'
                                        }}
                                    >
                                        🗑️ Supprimer
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {filteredDonors.length === 0 && (
                <p style={{ textAlign: 'center', padding: '40px', color: '#999' }}>
                    Aucun donneur trouvé
                </p>
            )}
        </div>
    );
};

export default AdminDashboard;