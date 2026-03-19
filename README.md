# AI Task Manager Assistant

An intelligent task management system with AI-powered insights using OpenAI API.

## Features

- **User Authentication**: JWT-based secure login/register
- **Task Management**: Full CRUD operations for tasks
- **AI Assistant**: Natural language queries about your tasks
- **Smart Insights**: AI analyzes your tasks and provides suggestions
- **Real-time Stats**: Track completion rates, overdue tasks, and more

## Tech Stack

### Backend
- Spring Boot 3.2.0
- MySQL 8.0
- Spring Security + JWT
- OpenAI API
- Spring Data JPA

### Frontend
- React 18
- Axios
- Modern CSS

## Prerequisites

- JDK 17+
- Maven 3.6+
- MySQL 8.0+
- Node.js 16+
- OpenAI API Key

## Setup Instructions

### 1. Database Setup

```sql
CREATE DATABASE ai_task_manager;
```

Or let the application create it automatically (configured in application.properties).

### 2. Backend Setup

```bash
cd backend

# Set OpenAI API key as environment variable:
# Linux/Mac: export OPENAI_API_KEY=your-key
# Windows: set OPENAI_API_KEY=your-key

# Update application.properties with MySQL credentials if needed

mvn clean install
mvn spring-boot:run
```

Backend runs on: http://localhost:8080

### 3. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on: http://localhost:3000

## Configuration

### Backend (application.properties)

```properties
# MySQL
spring.datasource.url=jdbc:mysql://localhost:3306/ai_task_manager?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=root

# OpenAI (uses OPENAI_API_KEY environment variable)
# Set environment variable: export OPENAI_API_KEY=your-key (Linux/Mac)
# Or: set OPENAI_API_KEY=your-key (Windows)
```

## Testing with Postman

1. Import `AI-Task-Manager.postman_collection.json` into Postman
2. Register a new user via "Register User" request
3. Copy the JWT token from the response
4. Set the `{{token}}` variable in Postman:
   - Click on the collection
   - Go to Variables tab
   - Update the `token` value with your JWT
5. Test all endpoints:
   - Authentication: Register, Login
   - Tasks: Create, Get All, Update, Delete
   - AI Assistant: Query with different questions

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Tasks (Requires JWT)
- `GET /api/tasks` - Get all tasks
- `POST /api/tasks` - Create task
- `PUT /api/tasks/{id}` - Update task
- `DELETE /api/tasks/{id}` - Delete task

### AI Assistant (Requires JWT)
- `POST /api/ai/query` - Query AI assistant

## AI Assistant Examples

Ask questions like:
- "Show tasks due tomorrow"
- "How many tasks are overdue?"
- "What's my completion rate?"
- "Suggest a schedule for my pending tasks"
- "Which tasks should I prioritize?"

## How It Works

1. User logs in and manages tasks
2. AI assistant has read-only access to user's task data
3. When user asks a question, AI analyzes:
   - Total tasks, completed, pending, overdue
   - Due dates and priorities
   - Task patterns and trends
4. AI provides insights and actionable suggestions
5. All responses are contextual to the user's actual data

## Security

- Passwords hashed with BCrypt
- JWT tokens for stateless authentication
- User-specific task isolation
- AI has read-only access to data
- CORS configured for frontend

## Project Structure

```
ai-task-manager/
├── backend/
│   ├── src/main/java/com/aitaskmanager/
│   │   ├── entity/          # User, Task entities
│   │   ├── repository/      # JPA repositories
│   │   ├── service/         # Business logic, OpenAI integration
│   │   ├── controller/      # REST endpoints
│   │   ├── security/        # JWT authentication
│   │   ├── config/          # Security configuration
│   │   └── dto/             # Request/Response objects
│   └── pom.xml
└── frontend/
    ├── src/
    │   ├── App.js           # Main React component
    │   ├── App.css          # Styles
    │   ├── api.js           # API service
    │   └── index.js         # Entry point
    └── package.json
```

## Development Notes

- Backend uses Spring Boot 3.2.0 with Java 17
- Frontend uses React 18 with functional components
- MySQL for production-ready relational data
- OpenAI GPT-3.5-turbo for AI responses
- JWT tokens expire after 24 hours

## Future Enhancements

- Task categories and tags
- Recurring tasks
- Team collaboration
- Calendar integration
- Email notifications
- Advanced AI scheduling algorithms
- Voice input for queries

## License

MIT License
