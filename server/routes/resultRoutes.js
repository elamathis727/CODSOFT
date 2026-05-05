const express = require('express');
const { submitAttempt, getUserResults } = require('../controllers/resultController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.route('/')
    .post(protect, submitAttempt)
    .get(protect, getUserResults);

module.exports = router;
