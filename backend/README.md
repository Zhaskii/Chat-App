# Chat App Backend - Phase 1

User Authentication & Management System built with Node.js, Express, TypeScript, and MongoDB.

## Features

- ✅ User Registration & Login with JWT Authentication
- ✅ User CRUD Operations with RESTful API
- ✅ Role-based Authorization (Admin/User)
- ✅ Password Hashing with bcryptjs
- ✅ Input Validation with Zod
- ✅ MongoDB Integration with Mongoose
- ✅ TypeScript for Type Safety
- ✅ Error Handling & Middleware

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB with Mongoose
- **Validation:** Zod
- **Authentication:** JWT (JSON Web Tokens)
- **Password Security:** bcryptjs

## Project Structure

```
backend/
├── src/
│   ├── controllers/
│   │   ├── auth.controller.ts       # Authentication logic
│   │   └── user.controller.ts       # User CRUD logic
│   ├── middleware/
│   │   ├── auth.ts                  # JWT verification & authorization
│   │   ├── validate.ts              # Zod validation middleware
│   │   └── errorHandler.ts          # Error handling middleware
│   ├── models/
│   │   └── User.ts                  # User schema & model
│   ├── routes/
│   │   ├── auth.routes.ts           # Authentication routes
│   │   └── user.routes.ts           # User CRUD routes
│   ├── utils/
│   │   ├── db.ts                    # MongoDB connection
│   │   └── jwt.ts                   # JWT utilities
│   ├── validators/
│   │   └── user.validator.ts        # Zod validation schemas
│   └── index.ts                     # Express app entry point
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript configuration
├── .env.example                     # Environment variables template
├── .gitignore                       # Git ignore rules
└── README.md                        # Documentation
```

## Installation

### Prerequisites
- Node.js (v14+)
- MongoDB (running locally or cloud connection)
- npm or yarn

### Steps

1. **Clone or navigate to backend folder:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file from template:**
```bash
cp .env.example .env
```

4. **Configure environment variables in `.env`:**
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/chat-app
JWT_SECRET=your_secure_jwt_secret_key_here
JWT_EXPIRATION=24h
```

5. **Start MongoDB** (if local):
```bash
mongod
```

6. **Run the development server:**
```bash
npm run dev
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "username",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe"
  }
}
```

#### Login User
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "user_id",
    "email": "user@example.com",
    "firstName": "John",
    "lastName": "Doe",
    "accessToken": "jwt_token_here"
  }
}
```

### User Management

All user endpoints require authentication. Include the token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

#### List All Users
```http
GET /api/v1/users
Authorization: Bearer <jwt_token>
```

#### Get User by ID
```http
GET /api/v1/users/:id
Authorization: Bearer <jwt_token>
```

#### Update User Profile
```http
PUT /api/v1/users/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "username": "new_username",
  "email": "newemail@example.com"
}
```

**Note:** Users can only update their own profile.

#### Delete User
```http
DELETE /api/v1/users/:id
Authorization: Bearer <jwt_token>
```

**Note:** Users can only delete their own profile. Performs hard delete (removes from database).

## Authorization Rules

- **Public Routes:**
  - `POST /api/v1/auth/register`
  - `POST /api/v1/auth/login`

- **Protected Routes (authenticated users):**
  - `GET /api/v1/users`
  - `GET /api/v1/users/:id`
  - `PUT /api/v1/users/:id` (own profile only)
  - `DELETE /api/v1/users/:id` (own profile only)

## Available Scripts

```bash
# Development server with hot reload
npm run dev

# Build TypeScript to JavaScript
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Error Handling

All errors are returned in a standardized format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Only for validation errors
}
```

## Validation Rules

### Register
- **Email:** Valid email format, unique
- **Username:** 3-30 characters, unique
- **Password:** Minimum 6 characters

### Login
- **Email:** Valid email format
- **Password:** Minimum 6 characters

### Update User
- **Email:** Valid email format (optional), unique if provided
- **Username:** 3-30 characters (optional), unique if provided

## Security Features

- ✅ Passwords are hashed with bcryptjs (salt rounds: 10)
- ✅ JWT tokens for stateless authentication
- ✅ Role-based access control (RBAC)
- ✅ Input validation with Zod
- ✅ CORS enabled for frontend integration
- ✅ Environment variables for sensitive data

## Next Phase

Phase 2 will include:
- Real-time Chat Features with Socket.IO
- Chat History Storage
- Message Broadcasting
- User Presence & Join/Leave Events
- Chat Statistics (total messages, active users)

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Verify `MONGO_URI` in `.env` is correct
- Check network connectivity for cloud MongoDB

### JWT Token Invalid
- Ensure token is in Authorization header as: `Bearer <token>`
- Check token expiration (default: 24h)
- Verify `JWT_SECRET` matches between generation and verification

### Port Already in Use
- Change `PORT` in `.env`
- Or kill the process using the port: `lsof -ti:5000 | xargs kill -9`

## Contributing

This is a learning project for the Palm Mind AI hiring process.

## License

MIT

