import React from 'react';
import { Link } from 'react-router-dom';

const QuizCard = ({ quiz }) => {
    return (
        <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3>{quiz.title}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{quiz.description}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)' }}>
                    ⏱ {quiz.time_limit ? `${quiz.time_limit} mins` : 'No limit'}
                </span>
                <Link to={`/quiz/${quiz.id}`} className="btn-primary" style={{ padding: '0.4rem 1rem', fontSize: '0.9rem' }}>
                    Take Quiz
                </Link>
            </div>
        </div>
    );
};

export default QuizCard;
