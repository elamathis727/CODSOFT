import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import QuestionForm from '../components/QuestionForm';

const CreateQuizPage = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [timeLimit, setTimeLimit] = useState('');
    const [questions, setQuestions] = useState([
        { questionText: '', options: [{ optionText: '', isCorrect: true }, { optionText: '', isCorrect: false }] }
    ]);
    const navigate = useNavigate();

    const addQuestion = () => {
        setQuestions([...questions, { questionText: '', options: [{ optionText: '', isCorrect: true }, { optionText: '', isCorrect: false }] }]);
    };

    const updateQuestion = (index, field, value) => {
        const newQuestions = [...questions];
        newQuestions[index][field] = value;
        setQuestions(newQuestions);
    };

    const removeQuestion = (index) => {
        setQuestions(questions.filter((_, i) => i !== index));
    };

    const addOption = (questionIndex) => {
        const newQuestions = [...questions];
        newQuestions[questionIndex].options.push({ optionText: '', isCorrect: false });
        setQuestions(newQuestions);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/quizzes', {
                title,
                description,
                timeLimit: timeLimit ? parseInt(timeLimit) : null,
                questions
            });
            navigate('/dashboard');
        } catch (error) {
            console.error('Failed to create quiz', error);
            alert('Error creating quiz. Please try again.');
        }
    };

    return (
        <div>
            <h2 style={{ marginBottom: '2rem' }}>Create a New Quiz</h2>
            <form onSubmit={handleSubmit}>
                <div className="glass-panel" style={{ marginBottom: '2rem' }}>
                    <input type="text" placeholder="Quiz Title" className="input-field" value={title} onChange={(e) => setTitle(e.target.value)} required />
                    <textarea placeholder="Description" className="input-field" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
                    <input type="number" placeholder="Time Limit (minutes) - optional" className="input-field" value={timeLimit} onChange={(e) => setTimeLimit(e.target.value)} min={1} />
                </div>

                <h3>Questions</h3>
                {questions.map((q, qIndex) => (
                    <div key={qIndex} style={{ position: 'relative' }}>
                        <QuestionForm 
                            index={qIndex} 
                            question={q} 
                            updateQuestion={updateQuestion} 
                            removeQuestion={removeQuestion} 
                        />
                        <button type="button" onClick={() => addOption(qIndex)} className="btn-outline" style={{ display: 'block', margin: '-1rem 0 2rem auto', fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}>
                            + Add Option
                        </button>
                    </div>
                ))}

                <button type="button" onClick={addQuestion} className="btn-outline" style={{ marginBottom: '2rem' }}>+ Add Question</button>

                <hr style={{ borderColor: 'var(--glass-border)', margin: '2rem 0' }} />
                
                <button type="submit" className="btn-primary" style={{ width: '100%', fontSize: '1.2rem', padding: '1rem' }}>Publish Quiz</button>
            </form>
        </div>
    );
};

export default CreateQuizPage;
