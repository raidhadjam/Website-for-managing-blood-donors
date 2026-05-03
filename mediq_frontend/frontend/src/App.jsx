import React, { useState, useEffect } from 'react';

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
const API_URL = 'http://localhost:8000/api';

function App() {
    const [donors, setDonors] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [showLogin, setShowLogin] = useState(false);
    const [loginError, setLoginError] = useState('');
    const [apiError, setApiError] = useState(false);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        blood_type: 'O+',
        phone: '',
        ville: '',
        last_donation: ''
    });

    // Styles CSS inline (pas de fichier CSS externe)
    const styles = {
        container: {
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        },
        main: {
            maxWidth: '1200px',
            margin: '0 auto'
        },
        header: {
            background: 'white',
            borderRadius: '15px',
            padding: '15px 25px',
            marginBottom: '20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '15px'
        },
        title: {
            color: '#e74c3c',
            margin: 0,
            fontSize: '24px'
        },
        subtitle: {
            color: '#666',
            margin: '5px 0 0',
            fontSize: '12px'
        },
        btnAdmin: {
            background: '#3498db',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: 'bold'
        },
        btnLogout: {
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '8px',
            cursor: 'pointer'
        },
        card: {
            background: 'white',
            borderRadius: '15px',
            padding: '20px',
            marginBottom: '20px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        },
        statsGrid: {
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
            gap: '15px',
            marginBottom: '20px'
        },
        statCard: {
            background: 'white',
            borderRadius: '15px',
            padding: '20px',
            textAlign: 'center'
        },
        statValue: {
            fontSize: '32px',
            fontWeight: 'bold',
            color: '#e74c3c'
        },
        statLabel: {
            fontSize: '14px',
            color: '#666'
        },
        formRow: {
            display: 'flex',
            gap: '15px',
            marginBottom: '15px',
            flexWrap: 'wrap'
        },
        input: {
            flex: 1,
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px'
        },
        select: {
            flex: 1,
            padding: '10px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            fontSize: '14px',
            background: 'white'
        },
        btnSubmit: {
            background: '#27ae60',
            color: 'white',
            border: 'none',
            padding: '12px',
            borderRadius: '8px',
            cursor: 'pointer',
            width: '100%',
            fontWeight: 'bold'
        },
        btnDelete: {
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            padding: '5px 10px',
            borderRadius: '5px',
            cursor: 'pointer'
        },
        table: {
            width: '100%',
            borderCollapse: 'collapse'
        },
        th: {
            padding: '12px',
            textAlign: 'left',
            borderBottom: '2px solid #ddd',
            background: '#f8f9fa'
        },
        td: {
            padding: '10px',
            borderBottom: '1px solid #eee'
        },
        modalOverlay: {
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000
        },
        modal: {
            background: 'white',
            borderRadius: '15px',
            padding: '30px',
            width: '350px'
        },
        modalInput: {
            width: '100%',
            padding: '10px',
            marginBottom: '15px',
            border: '1px solid #ddd',
            borderRadius: '8px',
            boxSizing: 'border-box'
        },
        modalBtn: {
            width: '100%',
            background: '#3498db',
            color: 'white',
            border: 'none',
            padding: '10px',
            borderRadius: '8px',
            cursor: 'pointer'
        },
        errorBox: {
            background: '#ffebee',
            color: '#c62828',
            padding: '15px',
            borderRadius: '10px',
            marginBottom: '20px',
            textAlign: 'center'
        }
    };

    // Charger les donneurs
    const loadDonors = async () => {
        try {
            setApiError(false);
            const res = await fetch(`${API_URL}/donors/`);
            const data = await res.json();

            let donorsList = [];
            if (Array.isArray(data)) {
                donorsList = data;
            } else if (data && data.results) {
                donorsList = data.results;
            } else {
                donorsList = [];
            }
            setDonors(donorsList);
        } catch (err) {
            console.error('Erreur API:', err);
            setApiError(true);
            setDonors([]);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDonors();
        const token = localStorage.getItem('admin_token');
        if (token) setIsAdmin(true);
    }, []);

    // Ajouter un donneur
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_URL}/donors/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                alert('✅ Donneur ajouté !');
                setFormData({ nom: '', email: '', blood_type: 'O+', phone: '', ville: '', last_donation: '' });
                loadDonors();
            } else {
                alert('❌ Erreur lors de l\'ajout');
            }
        } catch (err) {
            alert('❌ Erreur: ' + err.message);
        }
    };

    // Login admin
    const handleLogin = async (e) => {
        e.preventDefault();
        const username = e.target.username.value;
        const password = e.target.password.value;
        try {
            const res = await fetch(`${API_URL}/login/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password })
            });
            const data = await res.json();
            if (res.ok && data.token) {
                localStorage.setItem('admin_token', data.token);
                setIsAdmin(true);
                setShowLogin(false);
                alert('✅ Connecté !');
            } else {
                setLoginError('Identifiants invalides');
            }
        } catch (err) {
            setLoginError('Erreur de connexion');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('admin_token');
        setIsAdmin(false);
    };

    const handleDelete = async (id) => {
        if (!confirm('Supprimer ce donneur ?')) return;
        const token = localStorage.getItem('admin_token');
        try {
            await fetch(`${API_URL}/donors/${id}/`, {
                method: 'DELETE',
                headers: { 'Authorization': `Token ${token}` }
            });
            alert('✅ Supprimé');
            loadDonors();
        } catch (err) {
            alert('❌ Erreur');
        }
    };

    if (loading) {
        return (
            <div style={styles.container}>
                <div style={styles.main}>
                    <div style={styles.card}>
                        <h3>⏳ Chargement des données...</h3>
                        <p>Veuillez patienter...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.main}>
                {/* Header */}
                <div style={styles.header}>
                    <div>
                        <h1 style={styles.title}>🩸 Gestion des Donneurs de Sang</h1>
                        <p style={styles.subtitle}>Centre National de Transfusion Sanguine</p>
                    </div>
                    {isAdmin ? (
                        <div>
                            <span style={{ marginRight: '15px' }}>👑 Admin</span>
                            <button onClick={handleLogout} style={styles.btnLogout}>Déconnexion</button>
                        </div>
                    ) : (
                        <button onClick={() => setShowLogin(true)} style={styles.btnAdmin}>🔐 Administration</button>
                    )}
                </div>

                {/* Message d'erreur si API indisponible */}
                {apiError && (
                    <div style={styles.errorBox}>
                        ⚠️ Impossible de contacter le serveur. Vérifiez que Django est lancé sur http://localhost:8000
                        <br />
                        <small>Commande: cd backend && python manage.py runserver</small>
                    </div>
                )}

                {/* Statistiques */}
                <div style={styles.statsGrid}>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>{donors.length}</div>
                        <div style={styles.statLabel}>Donneurs</div>
                    </div>
                    <div style={styles.statCard}>
                        <div style={styles.statValue}>{BLOOD_TYPES.length}</div>
                        <div style={styles.statLabel}>Groupes</div>
                    </div>
                </div>

                {/* Formulaire */}
                <div style={styles.card}>
                    <h3>📝 Nouveau donneur</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={styles.formRow}>
                            <input type="text" placeholder="Nom complet" value={formData.nom} onChange={e => setFormData({ ...formData, nom: e.target.value })} required style={styles.input} />
                            <input type="email" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required style={styles.input} />
                        </div>
                        <div style={styles.formRow}>
                            <select value={formData.blood_type} onChange={e => setFormData({ ...formData, blood_type: e.target.value })} style={styles.select}>
                                {BLOOD_TYPES.map(t => <option key={t}>{t}</option>)}
                            </select>
                            <input type="tel" placeholder="Téléphone" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} style={styles.input} />
                        </div>
                        <div style={styles.formRow}>
                            <input type="text" placeholder="Ville" value={formData.ville} onChange={e => setFormData({ ...formData, ville: e.target.value })} style={styles.input} />
                            <input type="date" placeholder="Dernier don" value={formData.last_donation} onChange={e => setFormData({ ...formData, last_donation: e.target.value })} style={styles.input} />
                        </div>
                        <button type="submit" style={styles.btnSubmit}>➕ Ajouter le donneur</button>
                    </form>
                </div>

                {/* Liste des donneurs */}
                <div style={styles.card}>
                    <h3>📋 Liste des donneurs ({donors.length})</h3>
                    {donors.length === 0 ? (
                        <p style={{ textAlign: 'center', padding: '40px', color: '#999' }}>🩸 Aucun donneur enregistré</p>
                    ) : (
                        <div style={{ overflowX: 'auto' }}>
                            <table style={styles.table}>
                                <thead>
                                    <tr>
                                        <th style={styles.th}>Nom</th>
                                        <th style={styles.th}>Email</th>
                                        <th style={styles.th}>Groupe</th>
                                        <th style={styles.th}>Ville</th>
                                        {isAdmin && <th style={styles.th}>Actions</th>}
                                    </tr>
                                </thead>
                                <tbody>
                                    {donors.map((donor) => (
                                        <tr key={donor.id}>
                                            <td style={styles.td}><strong>{donor.nom}</strong></td>
                                            <td style={styles.td}>{donor.email}</td>
                                            <td style={styles.td}><span style={{ color: '#e74c3c', fontWeight: 'bold' }}>{donor.blood_type}</span></td>
                                            <td style={styles.td}>{donor.ville || '-'}</td>
                                            {isAdmin && (
                                                <td style={styles.td}>
                                                    <button onClick={() => handleDelete(donor.id)} style={styles.btnDelete}>🗑️</button>
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Modal Login */}
                {showLogin && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🔐 Connexion</h2>
                            <form onSubmit={handleLogin}>
                                <input type="text" name="username" placeholder="Nom d'utilisateur" required style={styles.modalInput} />
                                <input type="password" name="password" placeholder="Mot de passe" required style={styles.modalInput} />
                                {loginError && <p style={{ color: 'red', fontSize: '14px', textAlign: 'center' }}>{loginError}</p>}
                                <button type="submit" style={styles.modalBtn}>Se connecter</button>
                            </form>
                            <button onClick={() => setShowLogin(false)} style={{ ...styles.modalBtn, background: '#95a5a6', marginTop: '10px' }}>Fermer</button>
                            <p style={{ fontSize: '12px', textAlign: 'center', marginTop: '15px', color: '#999' }}>Demo: admin / admin123</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;