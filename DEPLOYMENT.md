# MovieFinder Deployment Guide

## ✅ Changes Made

- ✓ Removed local file references from `backend/package.json`
- ✓ Removed local file references from `frontend/package.json`
- ✓ Frontend already configured to use `VITE_API_URL` environment variable
- ✓ Backend already configured with proper CORS

## 🚀 Deployment Steps

### 1. Initialize Git & Push to GitHub

```bash
cd d:\MovieFinder
git init
git add .
git commit -m "Initial commit: MovieFinder app ready for deployment"
git remote add origin https://github.com/YOUR_USERNAME/moviefinder.git
git branch -M main
git push -u origin main
```

### 2. Deploy Backend to Railway

**Steps:**

1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub
3. Create new project → Connect your GitHub repo
4. Set environment variables in Railway dashboard:
   ```
   PORT=5000
   CLIENT_URL=https://YOUR_VERCEL_DOMAIN.vercel.app
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/moviefinder
   JWT_SECRET=your-long-random-secret-here
   JWT_EXPIRES_IN=7d
   TMDB_API_KEY=your-tmdb-api-key
   OPENAI_API_KEY=your-openai-api-key (optional)
   ```
5. Set start command: `npm install --prefix backend && node backend/src/server.js`
6. Deploy!
7. **Copy the Railway backend URL** (format: `https://moviefinder-prod.up.railway.app`)

### 3. Deploy Frontend to Vercel

**Steps:**

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your repository
4. Configure build settings:
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Add environment variables:
   - `VITE_API_URL=https://YOUR_RAILWAY_BACKEND_URL` (from step 2)
6. Deploy!
7. **Copy your Vercel frontend URL** (format: `https://moviefinder.vercel.app`)

### 4. Update Backend CORS

1. Go back to Railway dashboard
2. Update `CLIENT_URL` environment variable with your Vercel URL:
   ```
   CLIENT_URL=https://YOUR_VERCEL_FRONTEND_URL
   ```

## 📝 Environment Variables Reference

**Backend (.env or Railway env vars):**

- `PORT` - Server port (default: 5000)
- `CLIENT_URL` - Your Vercel frontend URL
- `MONGO_URI` - MongoDB Atlas connection string
- `JWT_SECRET` - Secret for JWT signing (generate a strong random string)
- `JWT_EXPIRES_IN` - JWT expiration (e.g., "7d")
- `TMDB_API_KEY` - Get from [themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
- `OPENAI_API_KEY` - Optional, for mood-based search

**Frontend (Vercel env vars):**

- `VITE_API_URL` - Your Railway backend URL

## 🔗 Your Deployed URLs

Once deployed, your app will be at:

- **Frontend**: `https://YOUR-APP.vercel.app`
- **Backend API**: `https://YOUR-APP.up.railway.app`

## 💾 MongoDB Atlas Setup

If you don't have MongoDB Atlas set up:

1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create M0 (free tier) cluster
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/moviefinder?retryWrites=true&w=majority`

## ✨ You're Ready!

Your app will be live and accessible globally, completely free!
