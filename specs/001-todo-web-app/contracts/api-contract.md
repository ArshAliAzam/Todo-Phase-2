# API Contract: Todo Full-Stack Web Application

**Date**: 2026-01-06  
**Feature**: Todo Full-Stack Web Application  
**Spec**: /specs/001-todo-web-app/spec.md

## Authentication API

### Register User
- **Endpoint**: `POST /api/auth/register`
- **Description**: Register a new user account
- **Request Body**:
  ```json
  {
    "email": "string (required, valid email)",
    "password": "string (required, min 8 chars)",
    "first_name": "string (optional, 1-50 chars)",
    "last_name": "string (optional, 1-50 chars)"
  }
  ```
- **Response (201)**:
  ```json
  {
    "id": "UUID",
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "created_at": "ISO datetime string"
  }
  ```
- **Response (400)**: Validation error
- **Response (409)**: Email already exists

### Login User
- **Endpoint**: `POST /api/auth/login`
- **Description**: Authenticate user and return JWT token
- **Request Body**:
  ```json
  {
    "email": "string (required)",
    "password": "string (required)"
  }
  ```
- **Response (200)**:
  ```json
  {
    "access_token": "JWT string",
    "token_type": "Bearer",
    "user": {
      "id": "UUID",
      "email": "string",
      "first_name": "string",
      "last_name": "string"
    }
  }
  ```
- **Response (400)**: Invalid credentials

### Get Current User
- **Endpoint**: `GET /api/auth/me`
- **Description**: Get authenticated user information
- **Headers**: `Authorization: Bearer {token}`
- **Response (200)**:
  ```json
  {
    "id": "UUID",
    "email": "string",
    "first_name": "string",
    "last_name": "string",
    "created_at": "ISO datetime string",
    "updated_at": "ISO datetime string"
  }
  ```
- **Response (401)**: Unauthorized

## Tasks API

### Get User Tasks
- **Endpoint**: `GET /api/tasks`
- **Description**: Get all tasks for the authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Query Parameters**:
  - `completed` (optional): boolean to filter by completion status
  - `limit` (optional): number of tasks to return (default: 50)
  - `offset` (optional): number of tasks to skip (default: 0)
- **Response (200)**:
  ```json
  {
    "tasks": [
      {
        "id": "UUID",
        "title": "string",
        "description": "string (optional)",
        "created_at": "ISO datetime string",
        "updated_at": "ISO datetime string",
        "due_date": "ISO datetime string (optional)",
        "completed": "boolean",
        "completed_at": "ISO datetime string (optional)"
      }
    ],
    "total": "number"
  }
  ```
- **Response (401)**: Unauthorized

### Create Task
- **Endpoint**: `POST /api/tasks`
- **Description**: Create a new task for the authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Request Body**:
  ```json
  {
    "title": "string (required, 1-200 chars)",
    "description": "string (optional)",
    "due_date": "ISO datetime string (optional)"
  }
  ```
- **Response (201)**:
  ```json
  {
    "id": "UUID",
    "title": "string",
    "description": "string (optional)",
    "created_at": "ISO datetime string",
    "updated_at": "ISO datetime string",
    "due_date": "ISO datetime string (optional)",
    "completed": "boolean",
    "completed_at": "ISO datetime string (optional)",
    "user_id": "UUID"
  }
  ```
- **Response (400)**: Validation error
- **Response (401)**: Unauthorized

### Get Task
- **Endpoint**: `GET /api/tasks/{task_id}`
- **Description**: Get a specific task for the authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Response (200)**:
  ```json
  {
    "id": "UUID",
    "title": "string",
    "description": "string (optional)",
    "created_at": "ISO datetime string",
    "updated_at": "ISO datetime string",
    "due_date": "ISO datetime string (optional)",
    "completed": "boolean",
    "completed_at": "ISO datetime string (optional)",
    "user_id": "UUID"
  }
  ```
- **Response (401)**: Unauthorized
- **Response (404)**: Task not found

### Update Task
- **Endpoint**: `PUT /api/tasks/{task_id}`
- **Description**: Update a specific task for the authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Request Body**:
  ```json
  {
    "title": "string (1-200 chars)",
    "description": "string (optional)",
    "due_date": "ISO datetime string (optional)"
  }
  ```
- **Response (200)**:
  ```json
  {
    "id": "UUID",
    "title": "string",
    "description": "string (optional)",
    "created_at": "ISO datetime string",
    "updated_at": "ISO datetime string",
    "due_date": "ISO datetime string (optional)",
    "completed": "boolean",
    "completed_at": "ISO datetime string (optional)",
    "user_id": "UUID"
  }
  ```
- **Response (400)**: Validation error
- **Response (401)**: Unauthorized
- **Response (404)**: Task not found

### Delete Task
- **Endpoint**: `DELETE /api/tasks/{task_id}`
- **Description**: Delete a specific task for the authenticated user
- **Headers**: `Authorization: Bearer {token}`
- **Response (204)**: Task deleted successfully
- **Response (401)**: Unauthorized
- **Response (404)**: Task not found

### Complete Task
- **Endpoint**: `PATCH /api/tasks/{task_id}/complete`
- **Description**: Mark a task as complete or incomplete
- **Headers**: `Authorization: Bearer {token}`
- **Request Body**:
  ```json
  {
    "completed": "boolean (required)"
  }
  ```
- **Response (200)**:
  ```json
  {
    "id": "UUID",
    "title": "string",
    "description": "string (optional)",
    "created_at": "ISO datetime string",
    "updated_at": "ISO datetime string",
    "due_date": "ISO datetime string (optional)",
    "completed": "boolean",
    "completed_at": "ISO datetime string (optional)",
    "user_id": "UUID"
  }
  ```
- **Response (400)**: Validation error
- **Response (401)**: Unauthorized
- **Response (404)**: Task not found

## Error Response Format

All error responses follow this format:
```json
{
  "detail": "Error message string"
}
```