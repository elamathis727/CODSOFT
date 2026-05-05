const express = require('express');
const { createQuiz, getQuizzes, getQuizById, getQuizWithQuestions } = require('../controllers/quizController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, createQuiz)
    .get(getQuizzes);

router.route('/:id')
    .get(getQuizById);

router.route('/:id/questions')
    .get(protect, getQuizWithQuestions);

module.exports = router;
