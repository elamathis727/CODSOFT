const db = require('../config/db');

const Quiz = {
    create: async (userId, title, description, timeLimit) => {
        const [result] = await db.query(
            'INSERT INTO quizzes (user_id, title, description, time_limit) VALUES (?, ?, ?, ?)',
            [userId, title, description, timeLimit]
        );
        return result.insertId;
    },

    findAll: async () => {
        const [rows] = await db.query('SELECT * FROM quizzes ORDER BY created_at DESC');
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query('SELECT * FROM quizzes WHERE id = ?', [id]);
        return rows[0];
    },

    findByUserId: async (userId) => {
        const [rows] = await db.query('SELECT * FROM quizzes WHERE user_id = ? ORDER BY created_at DESC', [userId]);
        return rows;
    },

    delete: async (id) => {
        const [result] = await db.query('DELETE FROM quizzes WHERE id = ?', [id]);
        return result.affectedRows;
    }
};

module.exports = Quiz;
