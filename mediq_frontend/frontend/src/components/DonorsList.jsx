import React, { useState } from 'react';
import { getBloodColor } from '../utils/constants';

const DonorsList = ({ donors, onDelete, onRefresh, onExport }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterBlood, setFilterBlood] = useState('');

    const filteredDonors = donors.filter(d => {
        const matchSearch = d.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
            d.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (d.ville || '').toLowerCase().includes(searchTerm.toLowerCase());
        const matchBlood = filterBlood === '' || d.blood_type === filterBlood;
        return matchSearch && matchBlood;
    });

    const bloodTypes = [...new Set(donors.map(d => d.blood_type))];

    return (
        <div>
            <div style={styles.toolbar}>
                <div style={styles.searchContainer}>
                    <input type="text" placeholder="🔍 Rechercher un donneur..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={styles.searchInput} />
                    <select value={filterBlood} onChange={(e) => setFilterBlood(e.target.value)} style={styles.filterSelect}>
                        <option value="">Tous les groupes</option>
                        {bloodTypes.map(type => <option key={type}>{type}</option>)}
                    </select>
                </div>
                <div style={styles.actions}>
                    <button onClick={onRefresh} className="ripple-button" style={styles.refreshBtn}>🔄 Rafraîchir</button>
                    <button onClick={onExport} className="ripple-button" style={styles.exportBtn}>📎 Exporter CSV</button>
                </div>
            </div>

            <div style={styles.statsInfo}>
                <p>📊 {filteredDonors.length} donneur(s) trouvé(s) sur {donors.length} total</p>
            </div>

            {filteredDonors.length === 0 ? (
                <div style={styles.emptyState}>🩸 Aucun donneur trouvé</div>
            ) : (
                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th>Nom</th><th>Email</th><th>Groupe</th><th>Téléphone</th><th>Ville</th><th>Dernier don</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDonors.map((donor, index) => (
                                <tr key={donor.id} className="zoom-in" style={{ animationDelay: `${index * 0.05}s` }}>
                                    <td><strong>{donor.nom}</strong></td>
                                    <td>{donor.email}</td>
                                    <td><span style={{ ...styles.bloodBadge, background: getBloodColor(donor.blood_type) }}>{donor.blood_type}</span></td>
                                    <td>{donor.phone || '-'}</td>
                                    <td>{donor.ville || '-'}</td>
                                    <td>{donor.last_donation || '-'}</td>
                                    <td>
                                        <button onClick={() => onDelete(donor.id, donor.nom)} style={styles.deleteBtn}>🗑️</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

const styles = {
    toolbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '15px',
        marginBottom: '20px',
    },
    searchContainer: {
        display: 'flex',
        gap: '10px',
        flex: 2,
        minWidth: '250px',
    },
    searchInput: {
        flex: 2,
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        fontSize: '14px',
    },
    filterSelect: {
        flex: 1,
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '10px',
        background: 'white',
    },
    actions: {
        display: 'flex',
        gap: '10px',
    },
    refreshBtn: {
        padding: '10px 20px',
        background: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
    },
    exportBtn: {
        padding: '10px 20px',
        background: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
    },
    statsInfo: {
        padding: '10px',
        marginBottom: '15px',
        background: '#f8f9fa',
        borderRadius: '10px',
        fontSize: '14px',
    },
    tableContainer: {
        overflowX: 'auto',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    bloodBadge: {
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: '20px',
        color: 'white',
        fontSize: '12px',
        fontWeight: 'bold',
    },
    deleteBtn: {
        background: '#e74c3c',
        color: 'white',
        border: 'none',
        padding: '5px 12px',
        borderRadius: '8px',
        cursor: 'pointer',
    },
    emptyState: {
        textAlign: 'center',
        padding: '60px',
        color: '#999',
    },
};

export default DonorsList;