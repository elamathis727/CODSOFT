import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Timer from '../components/Timer';

const TakeQuizPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [quiz, setQuiz] = useState(null);
    const [answers, setAnswers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQuiz = async () => {
            try {
                const { data } = await api.get(`/quizzes/${id}/questions`);
                setQuiz(data);
                setAnswers(data.questions.map(q => ({ questionId: q.id, selectedOptionId: null })));
            } catch (error) {
                console.error(error);
                navigate('/quizzes');
            } finally {
                setLoading(false);
            }
        };
        fetchQuiz();
    }, [id, navigate]);

    const handleSelectOption = (questionId, optionId) => {
        setAnswers(prev => prev.map(a => a.questionId === questionId ? { ...a, selectedOptionId: optionId } : a));
    };

    const submitQuiz = async () => {
        try {
            const { data } = await api.post('/results', { quizId: id, answers });
            navigate(`/result`, { state: { score: data.score, total: quiz.questions.length } });
        } catch (error) {
            console.error('Submit error:', error);
            alert('Failed to submit quiz.');
        }
    };

    if (loading) return <div className="page-center"><h3>Loading...</h3></div>;
    if (!quiz) return <div className="page-center"><h3>Quiz not found</h3></div>;

    const allAnswered = answers.every(a => a.selectedOptionId !== null);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>{quiz.title}</h2>
                {quiz.time_limit && <Timer timeLimit={quiz.time_limit} onTimeUp={submitQuiz} />}
            </div>

            {quiz.questions.map((q, index) => (
                <div key={q.id} className="glass-panel" style={{ marginBottom: '1.5rem' }}>
                    <h4>{index + 1}. {q.question_text}</h4>
                    <div style={{ marginTop: '1rem', display: 'grid', gap: '0.8rem' }}>
                        {q.options.map(opt => {
                            const isSelected = answers.find(a => a.questionId === q.id)?.selectedOptionId === opt.id;
                            return (
                                <button 
                                    key={opt.id}
                                    onClick={() => handleSelectOption(q.id, opt.id)}
                                    style={{
                                        textAlign: 'left',
                                        padding: '1rem',
                                        borderRadius: '8px',
                                        border: `1px solid ${isSelected ? 'var(--accent-color)' : 'var(--glass-border)'}`,
                                        background: isSelected ? 'rgba(59, 130, 246, 0.1)' : 'transparent',
                                        color: 'var(--text-primary)',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s'
                                    }}
                                >
                                    {opt.option_text}
                                </button>
                            );
                        })}
                    </div>
                </div>
            ))}

            <button 
                onClick={submitQuiz} 
                className="btn-primary" 
                style={{ width: '100%', fontSize: '1.2rem', padding: '1rem', marginTop: '1rem', opacity: allAnswered ? 1 : 0.6 }}
            >
                Submit Quiz
            </button>
        </div>
    );
};

export default TakeQuizPage;
