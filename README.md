# EduFeedback - Student Feedback Management System

![EduFeedback Banner](https://img.shields.io/badge/MERN-Stack-blueviolet?style=for-the-badge&logo=mongodb)

EduFeedback is a full-stack MERN web application designed for students to submit subject-specific feedback and for administrators to manage and analyze those submissions. This project features a beautiful, responsive, glassmorphic UI alongside a robust Express/MongoDB backend.

## ✨ Features

- **Student Portal:** A seamless interface for students to submit feedback, complete with inline client-side validation using `react-hook-form`.
- **Admin Dashboard:** A restricted area for administrators to view all feedback. Features subject-based filtering and dynamic average rating calculations.
- **Mock Authentication:** A simple built-in login gateway (`admin123`) protecting the dashboard.
- **Premium Aesthetics:** Deep dark mode with glassmorphism, animated gradients, and interactive micro-animations.

## 🛠️ Tech Stack

### Frontend
- React.js (Vite)
- React Router DOM
- React Hook Form
- Axios
- Lucide React (Icons)
- Vanilla CSS (Glassmorphism & CSS Variables)

### Backend
- Node.js
- Express.js
- MongoDB & Mongoose
- CORS & Dotenv

## 🚀 Getting Started

To run this application locally, you will need Node.js and a local or remote MongoDB instance.

### 1. Clone the repository
```bash
git clone https://github.com/NotDumbj/WE-OEL-2.git
cd WE-OEL-2
```

### 2. Setup the Backend
Open a terminal and navigate to the `backend` directory:
```bash
cd backend
npm install
```

Configure your MongoDB URI in `backend/.env` (it defaults to `mongodb://127.0.0.1:27017/student_feedback`).

Start the backend server:
```bash
npm run dev
```

### 3. Setup the Frontend
Open a new terminal tab and navigate to the `frontend` directory:
```bash
cd frontend
npm install
```

Start the Vite development server:
```bash
npm run dev
```

### 4. Open the App
Visit `http://localhost:5173` in your browser.
To access the Admin Dashboard, click **Admin Login** and use the password: `admin123`.

## 📂 Project Structure

```text
📦 WE-OEL-2
 ┣ 📂 backend
 ┃ ┣ 📂 models
 ┃ ┃ ┗ 📜 Feedback.js
 ┃ ┣ 📂 routes
 ┃ ┃ ┗ 📜 feedbackRoutes.js
 ┃ ┣ 📜 server.js
 ┃ ┗ 📜 .env
 ┣ 📂 frontend
 ┃ ┣ 📂 src
 ┃ ┃ ┣ 📂 components
 ┃ ┃ ┃ ┣ 📜 AdminLogin.jsx
 ┃ ┃ ┃ ┣ 📜 FeedbackForm.jsx
 ┃ ┃ ┃ ┗ 📜 FeedbackList.jsx
 ┃ ┃ ┣ 📜 App.jsx
 ┃ ┃ ┣ 📜 index.css
 ┃ ┃ ┗ 📜 main.jsx
 ┃ ┗ 📜 index.html
 ┗ 📜 README.md
```

## 📝 License

This project is open-source and created for educational purposes.
