import React from 'react';
import { useTimer } from '../hooks/useTimer';

const Timer = ({ timeLimit, onTimeUp }) => {
    const { formattedTime, timeLeft } = useTimer(timeLimit, onTimeUp);

    const isWarning = timeLeft < 60 && timeLeft > 0; // Less than 1 minute

    return (
        <div style={{ 
            padding: '0.5rem 1rem', 
            borderRadius: '8px', 
            background: isWarning ? 'rgba(239, 68, 68, 0.2)' : 'rgba(59, 130, 246, 0.2)',
            color: isWarning ? 'var(--danger-color)' : 'var(--accent-color)',
            fontWeight: 'bold',
            display: 'inline-block'
         }}>
            ⏱ {formattedTime}
        </div>
    );
};

export default Timer;
