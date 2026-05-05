# Online Quiz Maker

A full-stack web application to create, manage, and take quizzes. Built with modern, glassmorphism-inspired React (Vite) frontend, Node.js (Express) backend, and a MySQL database.

## Features
- **User Authentication**: Secure JWT-based login and registration.
- **Create Quizzes**: Simple and interactive interface for drafting questions and options on the fly.
- **Take Quizzes**: Includes visual timers, immediate feedback, and result chart rendering.
- **Dashboard**: Track your progress and review your past quiz attempts.

## Required Setup

### 1. Database Setup
1. Install MySQL and create a database named `online_quiz`.
2. Import `database/schema.sql` to generate the required tables.
3. (Optional) Import `database/seed.sql` to populate sample data.

### 2. Backend Setup
1. Navigate to the `server/` folder:
   ```bash
   cd server
   npm install
   ```
2. Make sure your MySQL credentials in `server/.env` exactly match your local MySQL configuration.
3. Start the backend Node server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the `client/` folder:
   ```bash
   cd client
   npm install
   ```
2. Start the Vite React development server:
   ```bash
   npm run dev
   ```

### 4. Usage
Open your web browser and navigate to `http://localhost:3000` (or the port Vite provides) to start making quizzes!
