import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <Link to="/" style={{ textDecoration: 'none', fontSize: '2rem', fontWeight: '900', letterSpacing: '2px', fontFamily: 'Orbitron, sans-serif' }}>
                <span style={{ color: '#ffffff' }}>QUIZ</span>
                <span style={{ color: 'var(--color-cyan)', textShadow: '0 0 10px rgba(0, 245, 255, 0.8)' }}>MAKER</span>
            </Link>
            
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
                {user ? (
                    <>
                        <Link to="/dashboard" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>Dashboard</Link>
                        <Link to="/create-quiz" style={{ color: 'var(--text-primary)', textDecoration: 'none', fontWeight: '600' }}>Create Quiz</Link>
                        <button onClick={handleLogout} className="btn-outline" style={{ padding: '0.5rem 1.5rem' }}>Logout</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="btn-outline" style={{ padding: '0.6rem 1.5rem', textDecoration: 'none' }}>Login</Link>
                        <Link to="/register" className="btn-primary" style={{ padding: '0.6rem 1.5rem', textDecoration: 'none' }}>Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
