# CareerX Backend API

Production-ready Express.js backend with MongoDB, JWT authentication, resume upload, and job management.

## Features

- User authentication (register/login) with JWT
- Role-based authorization (student/company/admin)
- Resume upload and analysis (PDF, DOC, DOCX)
- Job posting and application management
- MongoDB with Mongoose ODM
- Centralized error handling
- File upload with Multer
- Environment-based configuration

## Prerequisites

- Node.js 18+ and npm
- MongoDB running locally (or MongoDB Atlas URI)

## Installation

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Edit .env and set your values:
# - MONGO_URI (MongoDB connection string)
# - JWT_SECRET (secure random string, min 32 chars)
# - PORT (default 3001)
```

## Running Locally

```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:3001`

## Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Auth logic
│   ├── userController.js     # User profile logic
│   ├── resumeController.js   # Resume upload logic
│   └── jobController.js      # Jobs & applications logic
├── middleware/
│   ├── auth.js               # JWT verification & role auth
│   └── errorHandler.js       # Global error handler
├── models/
│   ├── User.js               # User schema
│   ├── Resume.js             # Resume analysis schema
│   ├── Job.js                # Job posting schema
│   └── Application.js        # Application schema
├── routes/
│   ├── auth.js               # Auth routes
│   ├── user.js               # User routes
│   ├── resume.js             # Resume routes
│   └── jobs.js               # Jobs routes
├── uploads/                  # Uploaded resumes
├── .env.example              # Environment template
├── server.js                 # Main server file
└── package.json
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
  - Body: `{ name, email, password, role? }`
  - Returns: `{ token, user }`
- `POST /api/auth/login` - Login user
  - Body: `{ email, password }`
  - Returns: `{ token, user }`
- `GET /api/auth/me` - Get current user (Protected)
  - Headers: `Authorization: Bearer <token>`

### User Profile

- `GET /api/user` - Get user profile (Protected)
- `PUT /api/user` - Update user profile (Protected)
  - Body: `{ name?, profile? }`
- `DELETE /api/user` - Delete account (Protected)

### Resume

- `POST /api/resume/upload` - Upload resume (Protected)
  - Form-data: `resume` (PDF/DOC/DOCX, max 2MB)
  - Returns: `{ resumeUrl, score, suggestions }`
- `GET /api/resume/history` - Get analysis history (Protected)
- `GET /api/resume/latest` - Get latest analysis (Protected)

### Jobs

- `GET /api/jobs` - Get all active jobs (Public)
  - Query: `?search=<term>&location=<loc>&jobType=<type>&page=1&limit=10`
- `POST /api/jobs` - Create job posting (Protected, Company only)
  - Body: `{ title, description, location, jobType?, salary?, requirements?, skills? }`
- `GET /api/jobs/:id` - Get job by ID (Public)
- `PUT /api/jobs/:id` - Update job (Protected, Owner only)
- `DELETE /api/jobs/:id` - Delete job (Protected, Owner only)
- `POST /api/jobs/:id/apply` - Apply for job (Protected, Student only)
  - Body: `{ resumeUrl, coverLetter? }`
- `GET /api/jobs/:id/applications` - Get job applications (Protected, Company only)
- `GET /api/jobs/my-applications` - Get user's applications (Protected, Student)

## Authentication

Include JWT token in requests:

```
Authorization: Bearer <your-jwt-token>
```

Or (legacy):

```
x-auth-token: <your-jwt-token>
```

## User Roles

- `student` - Can apply for jobs, upload resume
- `company` - Can create/manage job postings, view applications
- `admin` - Full access

## Testing

```bash
# Run test script
node test-backend.cjs
```

Or import `postman_collection.json` into Postman/Insomnia.

## Environment Variables

See `.env.example` for all configuration options:

- `MONGO_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing
- `PORT` - Server port (default 3001)
- `NODE_ENV` - Environment (development/production)
- `MAX_FILE_SIZE` - Max upload size in bytes (default 2MB)
- `ALLOWED_FILE_TYPES` - Comma-separated MIME types

## Error Handling

All errors return JSON:

```json
{
  "success": false,
  "error": "Error message here"
}
```

Success responses:

```json
{
  "success": true,
  "data": {}
}
```

## Production Deployment

1. Set strong `JWT_SECRET` in production
2. Use MongoDB Atlas or hosted MongoDB
3. Set `NODE_ENV=production`
4. Use process manager (PM2, systemd)
5. Set up reverse proxy (Nginx)
6. Enable HTTPS

## License

MIT

