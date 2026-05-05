const db = require('../config/db');

const Option = {
    create: async (questionId, optionText, isCorrect) => {
        const [result] = await db.query(
            'INSERT INTO options (question_id, option_text, is_correct) VALUES (?, ?, ?)',
            [questionId, optionText, isCorrect]
        );
        return result.insertId;
    },

    findByQuestionId: async (questionId) => {
        const [rows] = await db.query('SELECT * FROM options WHERE question_id = ?', [questionId]);
        return rows;
    }
};

module.exports = Option;
