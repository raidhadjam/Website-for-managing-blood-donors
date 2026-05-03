import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useAuth, AuthProvider } from './context/AuthContext';
import { donorAPI } from './services/api';
import './App.css';

// Types de sang
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

// Composant Formulaire Donneur
const DonorForm = ({ onDonorAdded }) => {
    const [formData, setFormData] = useState({
        nom: '',
        email: '',
        blood_type: 'O+',
        phone: '',
        last_donation: '',
        ville: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await donorAPI.create(formData);
            setFormData({ nom: '', email: '', blood_type: 'O+', phone: '', last_donation: '', ville: '' });
            if (onDonorAdded) onDonorAdded();
            alert('✅ Donneur ajouté avec succès !');
        } catch (error) {
            alert('❌ Erreur : ' + (error.response?.data?.email?.[0] || 'Email déjà utilisé'));
        }
        setLoading(false);
    };

    return (
        <div className="card">
            <h2>🩸 Nouveau Donneur</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-row">
                    <input type="text" name="nom" placeholder="Nom complet *" value={formData.nom} onChange={handleChange} required />
                    <input type="email" name="email" placeholder="Email *" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-row">
                    <select name="blood_type" value={formData.blood_type} onChange={handleChange}>
                        {BLOOD_TYPES.map(type => <option key={type}>{type}</option>)}
                    </select>
                    <input type="tel" name="phone" placeholder="Téléphone" value={formData.phone} onChange={handleChange} />
                </div>
                <div className="form-row">
                    <input type="date" name="last_donation" value={formData.last_donation} onChange={handleChange} />
                    <input type="text" name="ville" placeholder="Ville" value={formData.ville} onChange={handleChange} />
                </div>
                <button type="submit" disabled={loading}>{loading ? 'Ajout...' : '+ Ajouter'}</button>
            </form>
        </div>
    );
};

// Composant Dashboard Admin
const AdminDashboard = ({ donors, onDelete, onRefresh }) => {
    const [search, setSearch] = useState('');
    const [filterBlood, setFilterBlood] = useState('');
    const [stats, setStats] = useState([]);

    useEffect(() => {
        loadStats();
    }, [donors]);

    const loadStats = async () => {
        const res = await donorAPI.getStats();
        setStats(res.data);
    };

    const filteredDonors = donors.filter(d =>
        (d.nom.toLowerCase().includes(search.toLowerCase()) || d.email.toLowerCase().includes(search.toLowerCase())) &&
        (filterBlood === '' || d.blood_type === filterBlood)
    );

    return (
        <div className="admin-dashboard">
            <div className="stats-bar">
                <h3>📊 Statistiques par groupe sanguin</h3>
                <div className="stats-grid">
                    {stats.map(s => <span key={s.blood_type} className="stat-badge">{s.blood_type}: {s.count}</span>)}
                </div>
            </div>

            <div className="controls">
                <input type="text" placeholder="🔍 Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />
                <select value={filterBlood} onChange={e => setFilterBlood(e.target.value)}>
                    <option value="">Tous groupes</option>
                    {BLOOD_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
                <button onClick={onRefresh}>🔄 Rafraîchir</button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr><th>Nom</th><th>Email</th><th>Groupe</th><th>Téléphone</th><th>Ville</th><th>Dernier don</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {filteredDonors.map(donor => (
                            <tr key={donor.id}>
                                <td>{donor.nom}</td><td>{donor.email}</td><td className="blood-badge">{donor.blood_type}</td>
                                <td>{donor.phone || '-'}</td><td>{donor.ville || '-'}</td>
                                <td>{donor.last_donation || '-'}</td>
                                <td><button className="delete-btn" onClick={() => onDelete(donor.id)}>🗑️</button></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

// Composant Login
const LoginModal = ({ onLogin, onClose }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await onLogin(username, password);
        if (result.success) onClose();
        else setError(result.error);
    };

    return (
        <div className="modal">
            <div className="modal-content">
                <span className="close" onClick={onClose}>&times;</span>
                <h2>🔐 Admin Login</h2>
                <form onSubmit={handleSubmit}>
                    <input type="text" placeholder="Nom d'utilisateur" value={username} onChange={e => setUsername(e.target.value)} required />
                    <input type="password" placeholder="Mot de passe" value={password} onChange={e => setPassword(e.target.value)} required />
                    {error && <p className="error">{error}</p>}
                    <button type="submit">Se connecter</button>
                </form>
                <p className="demo-hint">Demo: admin / admin123</p>
            </div>
        </div>
    );
};

// Composant principal
const AppContent = () => {
    const { user, login, logout } = useAuth();
    const [donors, setDonors] = useState([]);
    const [showLogin, setShowLogin] = useState(false);
    const [loading, setLoading] = useState(true);

    const loadDonors = async () => {
        try {
            const res = await donorAPI.getAll();
            setDonors(res.data);
        } catch (error) {
            console.error('Erreur chargement', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDonors();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Supprimer ce donneur ?')) {
            await donorAPI.delete(id);
            loadDonors();
        }
    };

    return (
        <div className="app">
            <nav className="navbar">
                <h1>🩸 Gestion des Donneurs de Sang</h1>
                <div>
                    {user ? (
                        <>
                            <span className="admin-badge">👑 Admin: {user.username}</span>
                            <button onClick={logout}>Déconnexion</button>
                        </>
                    ) : (
                        <button onClick={() => setShowLogin(true)}>Admin Login</button>
                    )}
                </div>
            </nav>

            <div className="container">
                <DonorForm onDonorAdded={loadDonors} />

                {user ? (
                    <AdminDashboard donors={donors} onDelete={handleDelete} onRefresh={loadDonors} />
                ) : (
                    <div className="info-card">
                        <h3>📋 Liste publique des donneurs</h3>
                        {loading ? <p>Chargement...</p> : (
                            <div className="simple-list">
                                {donors.slice(0, 10).map(d => (
                                    <div key={d.id} className="donor-card-mini">
                                        <strong>{d.nom}</strong> - {d.blood_type} - {d.ville || 'Ville inconnue'}
                                    </div>
                                ))}
                                {donors.length === 0 && <p>Aucun donneur enregistré. Soyez le premier !</p>}
                            </div>
                        )}
                    </div>
                )}
            </div>

            {showLogin && <LoginModal onLogin={login} onClose={() => setShowLogin(false)} />}
        </div>
    );
};

function App() {
    return (
        <Router>
            <AuthProvider>
                <AppContent />
            </AuthProvider>
        </Router>
    );
}

export default App;