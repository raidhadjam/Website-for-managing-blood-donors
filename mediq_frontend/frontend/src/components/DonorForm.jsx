import React, { useState } from 'react';
import { donorAPI } from '../services/api';
import { BLOOD_TYPES } from '../utils/constants';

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
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await donorAPI.create(formData);
            setFormData({
                nom: '',
                email: '',
                blood_type: 'O+',
                phone: '',
                last_donation: '',
                ville: ''
            });
            if (onDonorAdded) onDonorAdded();
            alert('✅ Donneur ajouté avec succès !');
        } catch (err) {
            const message = err.response?.data?.email?.[0] || 'Erreur lors de l\'ajout';
            setError(message);
            alert('❌ ' + message);
        }
        setLoading(false);
    };

    return (
        <div style={{
            background: 'white',
            borderRadius: '15px',
            padding: '25px',
            marginBottom: '20px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.1)'
        }}>
            <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>
                🩸 Nouveau Donneur
            </h2>

            <form onSubmit={handleSubmit}>
                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' }}>
                    <input
                        type="text"
                        name="nom"
                        placeholder="Nom complet *"
                        value={formData.nom}
                        onChange={handleChange}
                        required
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                    <input
                        type="email"
                        name="email"
                        placeholder="Email *"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' }}>
                    <select
                        name="blood_type"
                        value={formData.blood_type}
                        onChange={handleChange}
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    >
                        {BLOOD_TYPES.map(type => (
                            <option key={type}>{type}</option>
                        ))}
                    </select>

                    <input
                        type="tel"
                        name="phone"
                        placeholder="Téléphone"
                        value={formData.phone}
                        onChange={handleChange}
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '15px', marginBottom: '15px', flexWrap: 'wrap' }}>
                    <input
                        type="date"
                        name="last_donation"
                        value={formData.last_donation}
                        onChange={handleChange}
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                    <input
                        type="text"
                        name="ville"
                        placeholder="Ville"
                        value={formData.ville}
                        onChange={handleChange}
                        style={{ flex: 1, padding: '12px', border: '1px solid #ddd', borderRadius: '8px' }}
                    />
                </div>

                {error && (
                    <div style={{ color: '#e74c3c', marginBottom: '15px', fontSize: '14px' }}>
                        ❌ {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        width: '100%',
                        background: '#27ae60',
                        color: 'white',
                        border: 'none',
                        padding: '12px',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        fontSize: '16px',
                        fontWeight: 'bold'
                    }}
                >
                    {loading ? 'Ajout en cours...' : '+ Ajouter le donneur'}
                </button>
            </form>
        </div>
    );
};

export default DonorForm;