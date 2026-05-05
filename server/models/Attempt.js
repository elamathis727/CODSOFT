const db = require('../config/db');

const Attempt = {
    create: async (quizId, userId) => {
        const [result] = await db.query(
            'INSERT INTO attempts (quiz_id, user_id) VALUES (?, ?)',
            [quizId, userId]
        );
        return result.insertId;
    },

    updateScore: async (id, score) => {
        const [result] = await db.query(
            'UPDATE attempts SET score = ?, completed_at = CURRENT_TIMESTAMP WHERE id = ?',
            [score, id]
        );
        return result.affectedRows;
    },

    findByUserId: async (userId) => {
        const [rows] = await db.query(
            `SELECT a.*, q.title as quiz_title 
             FROM attempts a 
             JOIN quizzes q ON a.quiz_id = q.id 
             WHERE a.user_id = ? ORDER BY a.started_at DESC`,
            [userId]
        );
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM attempts WHERE id = ?', [id]);
        return rows[0];
    }
};

module.exports = Attempt;
