import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <>
            <div className="stars-container">
                <div className="star"></div>
                <div className="star"></div>
                <div className="star"></div>
            </div>
            <div style={{ textAlign: 'center', marginTop: '10vh' }}>
                <h1 style={{ fontSize: '4.8rem', fontWeight: '900', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '2px' }}>
                    Unleash Your<br/>Knowledge
                </h1>
                <p style={{ fontSize: '1.3rem', color: 'var(--text-secondary)', maxWidth: '700px', margin: '0 auto 3rem', lineHeight: 1.8 }}>
                    Experience the next generation of interactive learning. Build dynamic quizzes with ultra-modern design or challenge yourself against the community's best.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/register" className="btn-primary" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>Get Started</Link>
                    <Link to="/quizzes" className="btn-outline" style={{ fontSize: '1.2rem', padding: '1rem 2.5rem' }}>Browse Quizzes</Link>
                </div>
            </div>
        </>
    );
};

export default HomePage;
