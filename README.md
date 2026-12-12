# TaskMate – MERN Task Management Application

TaskMate is a full-stack task management application built using the MERN stack. It allows users to securely register, log in, create tasks, view tasks, update task completion status, and delete tasks.

## Features

- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Create, view, update and delete tasks
- Task priority management (High, Medium, Low)
- Task descriptions and due dates
- User-specific task management
- MongoDB database integration

## Technologies Used

**Frontend**
- React.js
- Vite
- HTML, CSS, JavaScript

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

## Project Structure

```text
TaskMate/
├── frontend/
│   ├── src/
│   └── package.json
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskMate
```

### 2. Setup Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/taskmate
JWT_SECRET=your_secure_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend URL displayed in the terminal, usually:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Login a user |
| GET | `/api/tasks` | Get user tasks |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Toggle task completion |
| DELETE | `/api/tasks/:id` | Delete a task |

Task APIs require JWT authentication.

## Database

MongoDB stores user information and task details. Each task is associated with its respective user.

## Author

Developed as part of the Frigga Cloud Code0 Product Management Internship Assignment.

**Project Name:** TaskMate