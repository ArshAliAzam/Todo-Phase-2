# Quickstart Guide: Todo Full-Stack Web Application

**Date**: 2026-01-06  
**Feature**: Todo Full-Stack Web Application  
**Spec**: /specs/001-todo-web-app/spec.md

## Prerequisites

- Python 3.11+ installed
- Node.js 18+ installed
- PostgreSQL (or access to Neon Serverless PostgreSQL)
- Git installed

## Setup Instructions

### Backend Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd todo-app/backend
   ```

2. **Create a virtual environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables**:
   Create a `.env` file in the backend root with:
   ```env
   DATABASE_URL=postgresql://username:password@localhost:5432/todo_app
   BETTER_AUTH_SECRET=your-super-secret-jwt-key-here
   JWT_SECRET=your-jwt-secret-key
   ```

5. **Run database migrations**:
   ```bash
   alembic upgrade head
   ```

6. **Start the backend server**:
   ```bash
   uvicorn src.main:app --reload --port 8000
   ```

### Frontend Setup

1. **Navigate to the frontend directory**:
   ```bash
   cd todo-app/frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env.local` file in the frontend root with:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000
   NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:8000
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

## Running the Application

1. **Start the backend server** (in one terminal):
   ```bash
   cd backend
   uvicorn src.main:app --reload --port 8000
   ```

2. **Start the frontend server** (in another terminal):
   ```bash
   cd frontend
   npm run dev
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API docs: http://localhost:8000/docs
   - Backend API redoc: http://localhost:8000/redoc

## Key Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get JWT token
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user info (requires JWT)

### Tasks
- `GET /api/tasks` - Get current user's tasks (requires JWT)
- `POST /api/tasks` - Create a new task (requires JWT)
- `GET /api/tasks/{task_id}` - Get a specific task (requires JWT)
- `PUT /api/tasks/{task_id}` - Update a task (requires JWT)
- `DELETE /api/tasks/{task_id}` - Delete a task (requires JWT)
- `PATCH /api/tasks/{task_id}/complete` - Mark task as complete (requires JWT)

## Development Commands

### Backend
- Run tests: `pytest`
- Format code: `black . && isort .`
- Lint code: `flake8 .`

### Frontend
- Run tests: `npm test`
- Format code: `npm run format`
- Lint code: `npm run lint`
- Build for production: `npm run build`

## Troubleshooting

1. **Database connection issues**: Verify your PostgreSQL server is running and credentials are correct in `.env`
2. **JWT authentication fails**: Ensure `BETTER_AUTH_SECRET` matches between frontend and backend
3. **Frontend can't connect to backend**: Verify backend is running on the specified port and CORS settings
4. **UI doesn't match Avengers theme**: Check that Tailwind CSS is properly configured with the custom theme