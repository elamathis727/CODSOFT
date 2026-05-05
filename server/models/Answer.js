const db = require('../config/db');

const Answer = {
    create: async (attemptId, questionId, selectedOptionId) => {
        const [result] = await db.query(
            'INSERT INTO answers (attempt_id, question_id, selected_option_id) VALUES (?, ?, ?)',
            [attemptId, questionId, selectedOptionId]
        );
        return result.insertId;
    },

    findByAttemptId: async (attemptId) => {
        const [rows] = await db.query('SELECT * FROM answers WHERE attempt_id = ?', [attemptId]);
        return rows;
    }
};

module.exports = Answer;
