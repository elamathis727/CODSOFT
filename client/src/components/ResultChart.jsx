import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

const ResultChart = ({ score, total }) => {
    const data = {
        labels: ['Correct', 'Incorrect'],
        datasets: [
            {
                data: [score, total - score],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)', // Success green
                    'rgba(239, 68, 68, 0.8)',   // Danger red
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(239, 68, 68, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const options = {
        plugins: {
            legend: {
                labels: { color: '#f8fafc' }
            }
        }
    };

    return (
        <div style={{ width: '300px', height: '300px', margin: '0 auto' }}>
            <Doughnut data={data} options={options} />
            <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '1.2rem', fontWeight: 'bold' }}>
                Score: {score} / {total}
            </div>
        </div>
    );
};

export default ResultChart;
