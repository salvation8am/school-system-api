# School System API

## 1. Project Overview

The School System API is a backend application developed using Node.js, Express.js and MongoDB. It provides user authentication, course management and an AI-powered chat assistant.

The system supports different user roles, including regular users and administrators, with role-based access control.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- Groq AI API
- OpenAI SDK
- Thunder Client

## 3. Project Features

- User registration and login.
- Secure password hashing using bcryptjs.
- JWT-based authentication.
- Role-based authorization (User and Admin).
- Course creation, retrieval, updating and deletion.
- Ownership-based course updates.
- Admin-only course deletion.
- AI-powered school assistant.
- Individual user chat history.
- Retrieve and delete chat history.
- Request logging middleware.
- Custom 404 error handling.

## 4. Project Structure

```text
school-system-api/
│
├── config/
│   ├── db.js
│   └── ai.js
│
├── middleware/
│   ├── adminOnly.js
│   ├── logger.js
│   └── protect.js
│
├── models/
│   ├── Chat.js
│   ├── Item.js
│   └── User.js
│
├── routes/
│   ├── auth.js
│   ├── chat.js
│   └── items.js
│
├── app.js
├── .env
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 5. Installation and Setup

### Requirements

- Node.js
- MongoDB Atlas account
- Groq API key
- Visual Studio Code
- Thunder Client extension

### Installation

Clone or download the project, then open its folder in your terminal.

Install dependencies:

```bash
npm install
```

Create a `.env` file in the project root directory.

Configure the environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret_key
PORT=3000
AI_API_KEY=your_groq_api_key
AI_BASE_URL=https://api.groq.com/openai/v1
AI_MODEL=openai/gpt-oss-120b
```

Replace the placeholder values with your actual credentials. Never publish your real `.env` file.

## 6. Running the Application

Start the development server:

```bash
npm run dev
```

Start the application normally:

```bash
npm start
```

The API runs at:

```text
http://localhost:3000
```

## 7. API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login and generate JWT |
| GET | /api/auth/profile | Get authenticated user profile |

### Course Management

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/items | Retrieve all courses |
| GET | /api/items/:id | Retrieve one course |
| POST | /api/items | Create a course |
| PUT | /api/items/:id | Update a course |
| DELETE | /api/items/:id | Delete a course |

### AI Chat

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/chat | Send a message to AI |
| GET | /api/chat/history | Retrieve chat history |
| DELETE | /api/chat/history | Delete chat history |

### Administration

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/admin/dashboard | Access admin dashboard |

## 8. Authentication and Authorization

The application uses JSON Web Tokens (JWT) to authenticate users.

Passwords are hashed using bcryptjs before being stored in MongoDB.

Protected endpoints require a valid Bearer token.

Authorization rules:

- Regular users can create courses.
- Course creators and administrators can update courses.
- Only administrators can delete courses.
- Only administrators can access the admin dashboard.

## 9. AI Integration

The application integrates Groq AI through the OpenAI SDK.

The AI assistant provides information and assistance relating to courses, registration, learning resources and general school information.

Chat messages and AI responses are stored in MongoDB and associated with individual users.

## 10. Testing

The API endpoints were tested using Thunder Client.

Testing covered:

- User registration and login.
- JWT authentication.
- Protected routes.
- Administrator access restrictions.
- Course CRUD operations.
- AI chat responses.
- Chat history retrieval and deletion.
- Custom 404 error handling.

## 11. Error Handling

The application implements HTTP status codes, including:

- 200 – Successful request.
- 201 – Resource created successfully.
- 400 – Bad request.
- 401 – Unauthorized.
- 403 – Forbidden.
- 404 – Resource or route not found.
- 500 – Internal server error.
- 503 – AI service unavailable.

## 12. Security

- Passwords are hashed before storage.
- JWT authentication protects private routes.
- Role-based authorization restricts administrative operations.
- Environment variables protect sensitive configuration.
- `.gitignore` prevents private environment files from being committed.

## 13. Conclusion

The School System API demonstrates the practical application of backend development concepts, including RESTful API development, database management, authentication, authorization, middleware and third-party AI integration.

The project provides a foundation for developing more advanced school management applications.
