import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import AdminLogin from './AdminLogin';

const Navbar = () => {
    const { user, logout } = useAuth();
    const [showLogin, setShowLogin] = useState(false);

    return (
        <>
            <div style={{
                background: 'white',
                padding: '15px 30px',
                borderRadius: '15px',
                marginBottom: '20px',
                boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '15px'
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '2rem' }}>🩸</span>
                    <h1 style={{ color: '#e74c3c', fontSize: '1.5rem' }}>
                        Gestion des Donneurs de Sang
                    </h1>
                </div>

                <div>
                    {user ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <span style={{
                                background: '#2c3e50',
                                color: 'white',
                                padding: '5px 15px',
                                borderRadius: '20px',
                                fontSize: '14px'
                            }}>
                                👑 {user.username}
                            </span>
                            <button
                                onClick={logout}
                                style={{
                                    background: '#e74c3c',
                                    color: 'white',
                                    border: 'none',
                                    padding: '8px 20px',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontWeight: 'bold'
                                }}
                            >
                                Déconnexion
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setShowLogin(true)}
                            style={{
                                background: '#3498db',
                                color: 'white',
                                border: 'none',
                                padding: '8px 20px',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            🔐 Admin Login
                        </button>
                    )}
                </div>
            </div>

            {showLogin && <AdminLogin onClose={() => setShowLogin(false)} />}
        </>
    );
};

export default Navbar;