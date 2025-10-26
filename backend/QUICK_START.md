# Backend Quick Start Guide

## Prerequisites Check

```bash
node -v  # Should be v18 or higher
npm -v   # Should be v9 or higher
```

## Step 1: Setup Environment

```bash
cd backend

# Copy environment template
cp .env.example .env

# Edit .env and set your MongoDB URI and JWT secret
# For local development, defaults work fine:
# MONGO_URI=mongodb://localhost:27017/careerx
# JWT_SECRET=your_super_secure_jwt_secret_replace_this_with_random_string_min_32_chars
```

## Step 2: Install Dependencies

```bash
npm install
```

## Step 3: Start MongoDB

If using local MongoDB:
```bash
# macOS/Linux
mongod

# Windows
# MongoDB should be running as a service
# Or start manually from installation folder
```

If using MongoDB Atlas:
- Set `MONGO_URI` in `.env` to your Atlas connection string

## Step 4: Start Server

```bash
# Development mode (auto-reload)
npm run dev

# Production mode
npm start
```

You should see:
```
✅ MongoDB Connected: localhost
📊 Database: careerx
🚀 Server running in development mode
📡 API listening on port 3001
```

## Step 5: Test API

Open new terminal:

```bash
# Test health check
curl http://localhost:3001/

# Test API endpoint
curl http://localhost:3001/api/test

# Or run automated tests
node test-backend.cjs
```

## Step 6: Test Authentication

### Register a student:
```bash
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Student",
    "email": "student@test.com",
    "password": "password123",
    "role": "student"
  }'
```

Save the returned `token`.

### Login:
```bash
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "student@test.com",
    "password": "password123"
  }'
```

### Get profile (use token from above):
```bash
curl http://localhost:3001/api/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Step 7: Test Resume Upload

```bash
curl -X POST http://localhost:3001/api/resume/upload \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -F "resume=@/path/to/your/resume.pdf"
```

## Alternative: Use Postman

1. Import `postman_collection.json` into Postman
2. Set `baseUrl` to `http://localhost:3001`
3. Run requests in order (Register → Login → Other endpoints)
4. Token is auto-saved in collection variables

## Troubleshooting

### Port 3001 already in use
```bash
# Find process
netstat -ano | findstr :3001

# Kill process (Windows)
taskkill /PID <PID> /F

# Or change PORT in .env
PORT=3002
```

### MongoDB connection error
- Ensure MongoDB is running
- Check MONGO_URI in .env
- For local: `mongodb://localhost:27017/careerx`
- For Atlas: Get connection string from Atlas dashboard

### Module not found errors
```bash
rm -rf node_modules package-lock.json
npm install
```

### JWT errors
- Ensure JWT_SECRET is set in .env
- Use a strong secret (min 32 characters)

## API Quick Reference

### Base URL
```
http://localhost:3001
```

### Headers
```
Content-Type: application/json
Authorization: Bearer <token>
```

### Key Endpoints
- POST /api/auth/register - Register user
- POST /api/auth/login - Login user
- GET /api/user - Get profile
- POST /api/resume/upload - Upload resume
- GET /api/jobs - List jobs
- POST /api/jobs/:id/apply - Apply for job

See `README.md` for complete API documentation.

## Next Steps

1. ✅ Server running
2. ✅ Test endpoints working
3. ✅ Can register/login
4. ✅ Can upload resume
5. 📱 Connect frontend (already configured with proxy)
6. 🚀 Deploy to production

## Production Deployment Checklist

- [ ] Set strong JWT_SECRET
- [ ] Use MongoDB Atlas or hosted MongoDB
- [ ] Set NODE_ENV=production
- [ ] Use HTTPS
- [ ] Set up process manager (PM2)
- [ ] Configure reverse proxy (Nginx)
- [ ] Set up logging
- [ ] Set up monitoring
- [ ] Configure backups
- [ ] Review security headers

---

Need help? Check:
- `README.md` - Full API documentation
- `BACKEND_CHANGES.md` - Complete list of changes
- `postman_collection.json` - Ready-to-use API requests

