const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Option = require('../models/Option');

const createQuiz = async (req, res, next) => {
    try {
        const { title, description, timeLimit, questions } = req.body;
        const userId = req.user.id;

        const quizId = await Quiz.create(userId, title, description, timeLimit);

        for (let q of questions) {
            const questionId = await Question.create(quizId, q.questionText);
            for (let opt of q.options) {
                await Option.create(questionId, opt.optionText, opt.isCorrect);
            }
        }

        res.status(201).json({ message: 'Quiz created successfully', quizId });
    } catch (error) {
        next(error);
    }
};

const getQuizzes = async (req, res, next) => {
    try {
        const quizzes = await Quiz.findAll();
        res.json(quizzes);
    } catch (error) {
        next(error);
    }
};

const getQuizById = async (req, res, next) => {
    try {
        const quizId = req.params.id;
        const quiz = await Quiz.findById(quizId);
        if (!quiz) {
            res.status(404);
            throw new Error('Quiz not found');
        }
        res.json(quiz);
    } catch (error) {
        next(error);
    }
};

const getQuizWithQuestions = async (req, res, next) => {
    try {
        const quizId = req.params.id;
        const quiz = await Quiz.findById(quizId);
        if (!quiz) {
            res.status(404);
            throw new Error('Quiz not found');
        }

        const questions = await Question.findByQuizId(quizId);
        for (let q of questions) {
            const options = await Option.findByQuestionId(q.id);
            // Hide isCorrect for security when taking quiz
            q.options = options.map(opt => ({ id: opt.id, option_text: opt.option_text }));
        }

        res.json({ ...quiz, questions });
    } catch (error) {
        next(error);
    }
};

module.exports = { createQuiz, getQuizzes, getQuizById, getQuizWithQuestions };
