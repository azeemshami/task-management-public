## Setup Instructions

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/
DATABASE_NAME=nimbl
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d
```

### Running the Application

Development mode:

```bash
npm run dev
```

Build and run production:

```bash
npm run build
npm start
```

### Running Tests

```bash
npm test
```

### API Endpoints

#### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/self` - Get current authenticated user information

#### Tasks

- `POST /api/tasks` - Create a new task
- `GET /api/tasks` - Get all tasks (query: status, priority, page, limit)
- `GET /api/tasks/:id` - Get a single task
- `PUT /api/tasks/:id` - Update a task
- `DELETE /api/tasks/:id` - Delete a task (soft delete)
- `POST /api/tasks/:id/restore` - Restore a deleted task
- `PATCH /api/tasks/:id/status` - Toggle or set task status

Pagination defaults to `page=1` and `limit=10`. Responses include both items and pagination metadata:

```
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 42,
      "totalPages": 5,
      "hasNextPage": true,
      "hasPrevPage": false
    }
  }
}
```

### Authentication

All task endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <token>
```

### Example Request

Create Task:

```json
POST /api/tasks
Authorization: Bearer <token>
{
  "title": "Complete project",
  "description": "Finish the task management API",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59Z"
}
```

### Project Structure

```
src/
├── config/          # Environment and database configuration
├── controllers/     # Request handlers
├── middleware/      # Auth, validation, error handling
├── models/          # Mongoose schemas
├── routes/          # API routes
├── services/        # Business logic
├── types/           # TypeScript types and enums
├── utils/           # Utility functions
├── validators/      # Zod validation schemas
├── app.ts           # Express app configuration
└── server.ts        # Server entry point
```
