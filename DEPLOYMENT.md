# CareerX Suite - Deployment Guide

This guide will help you deploy the CareerX application to production using Render and MongoDB Atlas.

## 🎯 Deployment Overview

- **Frontend**: React + Vite app deployed as a static site
- **Backend**: Node.js + Express API deployed as a web service
- **Database**: MongoDB hosted on MongoDB Atlas (free tier available)

## 📋 Prerequisites

Before deploying, ensure you have:
- A GitHub account with your code pushed
- A [Render](https://render.com) account (free)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (free)

---

## Step 1: Set Up MongoDB Atlas (Database)

### 1.1 Create a MongoDB Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up or log in
3. Click **"Create"** to create a new cluster
4. Choose the **FREE tier** (M0 Sandbox)
5. Select a cloud provider and region close to your users
6. Click **"Create Cluster"**

### 1.2 Configure Database Access

1. In the left sidebar, click **"Database Access"**
2. Click **"Add New Database User"**
3. Choose **Password** authentication
4. Create a username and **strong password** (save these!)
5. Set permissions to **"Read and write to any database"**
6. Click **"Add User"**

### 1.3 Configure Network Access

1. In the left sidebar, click **"Network Access"**
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - This is needed for Render to connect
4. Click **"Confirm"**

### 1.4 Get Your Connection String

1. Go back to **"Database"** in the left sidebar
2. Click **"Connect"** on your cluster
3. Select **"Connect your application"**
4. Copy the connection string (it looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<username>` and `<password>` with your actual credentials
6. Add a database name before the `?`, for example:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/careerx?retryWrites=true&w=majority
   ```

---

## Step 2: Deploy Backend to Render

### 2.1 Create Backend Web Service

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Web Service"**
3. Connect your GitHub repository
4. Configure the service:

   **Basic Settings:**
   - **Name**: `careerx-backend` (or your preferred name)
   - **Region**: Choose closest to your users
   - **Branch**: `main`
   - **Root Directory**: `backend`
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

   **Instance Type:**
   - Select **"Free"** (this will spin down after 15 minutes of inactivity)

### 2.2 Add Environment Variables

In the **Environment Variables** section, add:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `PORT` | `3001` |
| `MONGODB_URI` | `mongodb+srv://...` (your connection string from Step 1.4) |
| `JWT_SECRET` | Generate a random string (at least 32 characters) |
| `JWT_EXPIRE` | `7d` |

To generate a secure JWT_SECRET, you can use:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 2.3 Deploy Backend

1. Click **"Create Web Service"**
2. Wait for the deployment to complete (5-10 minutes)
3. Once deployed, you'll get a URL like: `https://careerx-backend.onrender.com`
4. Test it by visiting: `https://careerx-backend.onrender.com/api/test`

---

## Step 3: Deploy Frontend to Render

### 3.1 Create Frontend Static Site

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Static Site"**
3. Connect your GitHub repository (same repo)
4. Configure the site:

   **Basic Settings:**
   - **Name**: `careerx-frontend` (or your preferred name)
   - **Branch**: `main`
   - **Root Directory**: Leave empty (it's the root of your repo)
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`

### 3.2 Add Environment Variables

In the **Environment Variables** section, add:

| Key | Value |
|-----|-------|
| `VITE_API_URL` | `https://careerx-backend.onrender.com/api` |

**Important**: Replace `careerx-backend` with your actual backend service name from Step 2!

### 3.3 Deploy Frontend

1. Click **"Create Static Site"**
2. Wait for the deployment to complete (5-10 minutes)
3. Once deployed, you'll get a URL like: `https://careerx-frontend.onrender.com`
4. Visit your frontend URL to see your live application!

---

## Step 4: Update Backend CORS Settings

Now that you have your frontend URL, update the backend to allow requests from it:

### Option A: Update via Render Dashboard

1. Go to your backend service on Render
2. Click **"Environment"** in the left sidebar
3. Add a new environment variable:
   - **Key**: `FRONTEND_URL`
   - **Value**: `https://careerx-frontend.onrender.com` (your actual frontend URL)
4. Click **"Save Changes"**
5. The backend will automatically redeploy

### Option B: Update Code (Recommended)

Update `backend/server.js` to use dynamic CORS:

```javascript
// Replace the cors middleware section with:
app.use(cors({
  origin: process.env.FRONTEND_URL || '*',
  credentials: true
}));
```

Then push the changes to GitHub, and Render will auto-deploy.

---

## Step 5: Test Your Deployment

1. Visit your frontend URL
2. Try signing up for a new account
3. Test login functionality
4. Try uploading a resume
5. Navigate through different pages

---

## 🚀 Alternative Deployment Options

### Option 1: Deploy Using Render Blueprint

If you want to deploy both services at once, you can use the `render.yaml` file in the root:

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click **"New +"** → **"Blueprint"**
3. Connect your repository
4. Render will automatically detect `render.yaml` and set up both services
5. You'll still need to manually add environment variables (MongoDB URI, JWT_SECRET, etc.)

### Option 2: Vercel (Frontend) + Render (Backend)

You can also deploy the frontend to Vercel:

1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: Leave empty
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add environment variable: `VITE_API_URL` with your backend URL
5. Deploy!

---

## 🔧 Environment Variables Summary

### Backend (.env)
```env
NODE_ENV=production
PORT=3001
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/careerx?retryWrites=true&w=majority
JWT_SECRET=your-super-secure-secret-key-at-least-32-characters-long
JWT_EXPIRE=7d
FRONTEND_URL=https://your-frontend-url.onrender.com
```

### Frontend (.env)
```env
VITE_API_URL=https://your-backend-url.onrender.com/api
```

---

## 📝 Post-Deployment Checklist

- [ ] MongoDB cluster is running and accessible
- [ ] Backend service is deployed and accessible
- [ ] Backend `/api/test` endpoint returns success
- [ ] Frontend is deployed and accessible
- [ ] Frontend can connect to backend API
- [ ] User registration works
- [ ] User login works
- [ ] Resume upload works
- [ ] All pages load correctly

---

## 🐛 Troubleshooting

### Backend won't start
- Check the Render logs for error messages
- Verify MongoDB connection string is correct
- Ensure all environment variables are set
- Check MongoDB Atlas network access allows 0.0.0.0/0

### Frontend can't connect to backend
- Verify `VITE_API_URL` is set correctly
- Check backend CORS settings include your frontend URL
- Check browser console for network errors
- Ensure backend service is running (not spun down)

### 502 Bad Gateway on Backend
- Render free tier spins down after 15 minutes of inactivity
- First request may take 30-60 seconds to wake up
- Consider upgrading to a paid plan for always-on service

### MongoDB connection errors
- Verify username and password in connection string
- Check network access whitelist includes 0.0.0.0/0
- Ensure database user has correct permissions

---

## 💰 Pricing

All services can be deployed for **FREE**:

- **MongoDB Atlas**: Free M0 cluster (512 MB storage)
- **Render**: Free tier for web services (spins down after inactivity)
- **Render Static Sites**: Free

**Note**: Free tier limitations:
- Backend spins down after 15 minutes of inactivity
- First request after spin-down takes 30-60 seconds
- 750 hours/month of runtime

For production use with paying users, consider upgrading to paid plans.

---

## 🔄 Continuous Deployment

Both services are set up with automatic deployment:
- Push to `main` branch on GitHub
- Render automatically detects changes
- Services rebuild and redeploy automatically

---

## 📚 Additional Resources

- [Render Documentation](https://render.com/docs)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

## 🎉 Congratulations!

Your CareerX application is now live! Share your URL with users and start helping them with their career journey!

**Frontend URL**: `https://careerx-frontend.onrender.com`  
**Backend API**: `https://careerx-backend.onrender.com`

---

## 📞 Support

If you encounter any issues:
1. Check the troubleshooting section above
2. Review Render logs for error messages
3. Check MongoDB Atlas metrics and logs
4. Verify all environment variables are correct

Good luck with your deployment! 🚀

