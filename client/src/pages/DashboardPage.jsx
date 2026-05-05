import React, { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../api/axios';

const DashboardPage = () => {
    const { user } = useAuth();
    const [results, setResults] = useState([]);

    useEffect(() => {
        const fetchResults = async () => {
            try {
                const { data } = await api.get('/results');
                setResults(data);
            } catch (error) {
                console.error('Failed to fetch results', error);
            }
        };
        fetchResults();
    }, []);

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Welcome, {user?.username}!</h2>
            <div className="glass-panel">
                <h3 style={{ marginBottom: '1rem' }}>Your Progress</h3>
                {results.length === 0 ? (
                    <p style={{ color: 'var(--text-secondary)' }}>You haven't taken any quizzes yet.</p>
                ) : (
                    <div style={{ display: 'grid', gap: '1rem' }}>
                        {results.map((res) => (
                            <div key={res.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                                <div>
                                    <h4 style={{ margin: 0 }}>{res.quiz_title}</h4>
                                    <small style={{ color: 'var(--text-secondary)' }}>{new Date(res.started_at).toLocaleString()}</small>
                                </div>
                                <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--accent-color)' }}>
                                    Score: {res.score}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;
