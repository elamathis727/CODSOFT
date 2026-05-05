import React from 'react';

const QuestionForm = ({ index, question, updateQuestion, removeQuestion }) => {
    return (
        <div className="glass-panel" style={{ marginBottom: '1.5rem', position: 'relative' }}>
            <button 
                type="button" 
                onClick={() => removeQuestion(index)}
                className="btn-outline"
                style={{ position: 'absolute', top: '1rem', right: '1rem', padding: '0.3rem 0.6rem', color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}
            >
                ✕
            </button>
            
            <h4>Question {index + 1}</h4>
            <input 
                type="text" 
                className="input-field" 
                placeholder="Enter question text"
                value={question.questionText}
                onChange={(e) => updateQuestion(index, 'questionText', e.target.value)}
                style={{ marginTop: '1rem' }}
                required
            />

            <div style={{ marginTop: '1rem', display: 'grid', gap: '0.5rem' }}>
                {question.options.map((opt, optIndex) => (
                    <div key={optIndex} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <input 
                            type="radio" 
                            name={`correct-${index}`} 
                            checked={opt.isCorrect}
                            onChange={() => {
                                const newOptions = [...question.options];
                                newOptions.forEach((o, i) => o.isCorrect = i === optIndex);
                                updateQuestion(index, 'options', newOptions);
                            }}
                            required
                        />
                        <input 
                            type="text" 
                            className="input-field" 
                            style={{ marginBottom: 0 }}
                            placeholder={`Option ${optIndex + 1}`}
                            value={opt.optionText}
                            onChange={(e) => {
                                const newOptions = [...question.options];
                                newOptions[optIndex].optionText = e.target.value;
                                updateQuestion(index, 'options', newOptions);
                            }}
                            required
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuestionForm;
