# Quick Deployment Guide - CareerX Suite

## ⚡ 5-Minute Deployment

### 1. MongoDB Atlas (2 minutes)
1. Create free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create cluster → Choose FREE tier
3. Database Access → Add user with password
4. Network Access → Allow 0.0.0.0/0
5. Copy connection string → Replace `<username>`, `<password>`, add database name

### 2. Backend on Render (2 minutes)
1. Go to [Render](https://dashboard.render.com/)
2. New + → Web Service → Connect GitHub repo
3. Settings:
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `npm start`
4. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=3001
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<generate-random-32-char-string>
   JWT_EXPIRE=7d
   ```
5. Create Web Service → Wait for deploy
6. Copy backend URL: `https://careerx-backend.onrender.com`

### 3. Frontend on Render (1 minute)
1. New + → Static Site → Same GitHub repo
2. Settings:
   - Root Directory: (empty)
   - Build: `npm install && npm run build`
   - Publish: `dist`
3. Add Environment Variable:
   ```
   VITE_API_URL=https://careerx-backend.onrender.com/api
   ```
4. Create Static Site → Wait for deploy
5. Done! Visit your frontend URL

### 4. Update Backend CORS
1. Go to backend service on Render
2. Environment → Add:
   ```
   FRONTEND_URL=https://careerx-frontend.onrender.com
   ```
3. Save (auto-redeploys)

## 🎉 You're Live!

Test your app:
- ✅ Visit frontend URL
- ✅ Sign up / Login
- ✅ Upload resume
- ✅ Navigate pages

## 📖 Need Help?
See full guide: [DEPLOYMENT.md](./DEPLOYMENT.md)

