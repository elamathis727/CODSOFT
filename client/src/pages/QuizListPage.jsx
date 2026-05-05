import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import QuizCard from '../components/QuizCard';

const QuizListPage = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const { data } = await api.get('/quizzes');
                setQuizzes(data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, []);

    if (loading) return <div className="page-center"><h3>Loading Quizzes...</h3></div>;

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Available Quizzes</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                {quizzes.map(quiz => (
                    <QuizCard key={quiz.id} quiz={quiz} />
                ))}
            </div>
            {quizzes.length === 0 && <p>No quizzes available yet.</p>}
        </div>
    );
};

export default QuizListPage;
