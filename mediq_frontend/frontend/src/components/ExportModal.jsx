import React from 'react';

const ExportModal = ({ donors, onClose }) => {
    const exportToCSV = () => {
        const headers = ['Nom', 'Email', 'Groupe Sanguin', 'Téléphone', 'Ville', 'Dernier Don', 'Date Inscription'];
        const csvData = donors.map(d => [
            d.nom, d.email, d.blood_type, d.phone || '', d.ville || '', d.last_donation || '',
            new Date(d.created_at).toLocaleDateString()
        ]);
        const csvContent = [headers, ...csvData].map(row => row.join(',')).join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `donneurs_sang_${new Date().toISOString().split('T')[0]}.csv`;
        link.click();
        alert('✅ Export CSV réussi !');
        onClose();
    };

    const exportToJSON = () => {
        const data = {
            exportDate: new Date().toISOString(),
            totalDonors: donors.length,
            donors: donors
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `donneurs_export_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        alert('✅ Export JSON réussi !');
        onClose();
    };

    return (
        <div style={styles.overlay}>
            <div className="zoom-in" style={styles.modal}>
                <div style={styles.header}>
                    <h2 style={styles.title}>📎 Exporter les données</h2>
                    <button onClick={onClose} style={styles.closeBtn}>&times;</button>
                </div>

                <div style={styles.content}>
                    <p style={styles.info}>📊 {donors.length} donneurs à exporter</p>

                    <div style={styles.options}>
                        <button onClick={exportToCSV} className="ripple-button" style={styles.csvBtn}>
                            📄 Exporter en CSV
                        </button>
                        <button onClick={exportToJSON} className="ripple-button" style={styles.jsonBtn}>
                            📋 Exporter en JSON
                        </button>
                    </div>

                    <p style={styles.note}>
                        Note: Les fichiers exportés seront téléchargés automatiquement
                    </p>
                </div>
            </div>
        </div>
    );
};

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(5px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
    },
    modal: {
        background: 'white',
        borderRadius: '20px',
        padding: '25px',
        width: '90%',
        maxWidth: '400px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    title: {
        fontSize: '20px',
        color: '#2c3e50',
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
    },
    content: {
        textAlign: 'center',
    },
    info: {
        marginBottom: '20px',
        color: '#666',
    },
    options: {
        display: 'flex',
        gap: '15px',
        justifyContent: 'center',
        marginBottom: '20px',
    },
    csvBtn: {
        padding: '10px 20px',
        background: '#27ae60',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
    },
    jsonBtn: {
        padding: '10px 20px',
        background: '#3498db',
        color: 'white',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
    },
    note: {
        fontSize: '11px',
        color: '#999',
    },
};

export default ExportModal;