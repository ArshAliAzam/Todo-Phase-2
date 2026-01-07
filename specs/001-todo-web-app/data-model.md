# Data Model: Todo Full-Stack Web Application

**Date**: 2026-01-06  
**Feature**: Todo Full-Stack Web Application  
**Spec**: /specs/001-todo-web-app/spec.md

## Entities

### User
Represents a registered user with authentication details.

**Fields**:
- `id`: UUID (Primary Key) - Unique identifier for the user
- `email`: String (Unique, Indexed) - User's email address for login
- `hashed_password`: String - Bcrypt hashed password
- `created_at`: DateTime - Timestamp of account creation
- `updated_at`: DateTime - Timestamp of last update
- `is_active`: Boolean - Whether the account is active (default: true)
- `first_name`: String (Optional) - User's first name
- `last_name`: String (Optional) - User's last name

**Validation Rules**:
- Email must be a valid email format
- Email must be unique across all users
- Password must meet minimum security requirements (8+ characters)
- First and last names must be 1-50 characters if provided

**Relationships**:
- One-to-Many: User has many Tasks

### Task
Represents a todo item with title, description, and status.

**Fields**:
- `id`: UUID (Primary Key) - Unique identifier for the task
- `title`: String (Indexed) - Task title (required, max 200 chars)
- `description`: Text (Optional) - Detailed task description
- `created_at`: DateTime - Timestamp of task creation
- `updated_at`: DateTime - Timestamp of last update
- `due_date`: DateTime (Optional) - Deadline for the task
- `completed`: Boolean - Whether the task is completed (default: false)
- `completed_at`: DateTime (Optional) - Timestamp when task was completed
- `user_id`: UUID (Foreign Key) - Reference to the owning user

**Validation Rules**:
- Title is required and must be 1-200 characters
- Description, if provided, must be less than 10,000 characters
- Due date, if set, must be in the future
- Completed status can only be set by the task owner
- User_id must reference an existing, active user

**Relationships**:
- Many-to-One: Task belongs to a User (owner)

## State Transitions

### Task State Transitions
- **Created**: When a new task is created, `completed` is false by default
- **Updated**: When task details are modified, `updated_at` is set to current timestamp
- **Completed**: When a task is marked as complete, `completed` is set to true and `completed_at` is set to current timestamp
- **Reopened**: When a completed task is marked as incomplete, `completed` is set to false and `completed_at` is set to null

## Database Indexes

- User.email: Unique index for fast login lookups
- User.created_at: Index for sorting and filtering by creation date
- Task.user_id: Index for efficient user-specific queries
- Task.created_at: Index for sorting tasks by creation date
- Task.due_date: Index for filtering by deadline
- Task.completed: Index for filtering completed/incomplete tasks