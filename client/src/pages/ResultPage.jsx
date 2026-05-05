import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import ResultChart from '../components/ResultChart';

const ResultPage = () => {
    const location = useLocation();
    
    if (!location.state) {
        return <Navigate to="/dashboard" replace />;
    }

    const { score, total } = location.state;
    const percentage = Math.round((score / total) * 100);

    return (
        <div className="page-center">
            <div className="glass-panel" style={{ textAlign: 'center', width: '100%', maxWidth: '600px' }}>
                <h2 style={{ marginBottom: '2rem' }}>Quiz Results</h2>
                
                <ResultChart score={score} total={total} />
                
                <h3 style={{ marginTop: '2rem', color: percentage >= 50 ? 'var(--success-color)' : 'var(--danger-color)' }}>
                    You scored {percentage}%
                </h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                    {percentage >= 80 ? 'Excellent job!' : percentage >= 50 ? 'Good effort!' : 'Better luck next time!'}
                </p>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                    <Link to="/quizzes" className="btn-primary">Take Another Quiz</Link>
                    <Link to="/dashboard" className="btn-outline">Go to Dashboard</Link>
                </div>
            </div>
        </div>
    );
};

export default ResultPage;
