USE online_quiz;

-- User with an example securely hashed password (plain text: 'password123')
INSERT INTO users (username, email, password) VALUES 
('testuser', 'test@example.com', '$2b$10$rN2/xI./B008/7G6H4D2IebI5lH4gU2PqQ10S91n8k/qB12O9hOai');

INSERT INTO quizzes (user_id, title, description, time_limit) VALUES 
(1, 'General Knowledge Quiz', 'A simple quiz about general knowledge.', 10);

INSERT INTO questions (quiz_id, question_text) VALUES 
(1, 'What is the capital of France?'),
(1, 'Which planet is known as the Red Planet?');

INSERT INTO options (question_id, option_text, is_correct) VALUES 
(1, 'Berlin', FALSE),
(1, 'London', FALSE),
(1, 'Paris', TRUE),
(1, 'Madrid', FALSE),
(2, 'Venus', FALSE),
(2, 'Mars', TRUE),
(2, 'Jupiter', FALSE),
(2, 'Saturn', FALSE);
