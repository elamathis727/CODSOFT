const Attempt = require('../models/Attempt');
const Answer = require('../models/Answer');
const Option = require('../models/Option');

const submitAttempt = async (req, res, next) => {
    try {
        const { quizId, answers } = req.body;
        const userId = req.user.id;

        const attemptId = await Attempt.create(quizId, userId);

        let score = 0;

        for (let ans of answers) {
            const { questionId, selectedOptionId } = ans;
            
            await Answer.create(attemptId, questionId, selectedOptionId);

            const options = await Option.findByQuestionId(questionId);
            const selectedOpt = options.find(o => o.id === parseInt(selectedOptionId));
            
            if (selectedOpt && selectedOpt.is_correct) {
                score += 1;
            }
        }

        await Attempt.updateScore(attemptId, score);

        res.status(201).json({ message: 'Quiz submitted successfully', score, attemptId });
    } catch (error) {
        next(error);
    }
};

const getUserResults = async (req, res, next) => {
    try {
        const userId = req.user.id;
        const attempts = await Attempt.findByUserId(userId);
        res.json(attempts);
    } catch (error) {
        next(error);
    }
};

module.exports = { submitAttempt, getUserResults };
