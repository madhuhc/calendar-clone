# 🚀 Deployment Guide

Complete step-by-step guide to deploy your Google Calendar Clone to production.

## 📋 Prerequisites

Before deploying, ensure you have:
- [ ] GitHub account with your code pushed
- [ ] All features tested locally
- [ ] Backend builds without errors (`npm run build`)
- [ ] Frontend builds without errors (`npm run build`)

---

## 🎯 Deployment Overview

We'll deploy:
1. **Backend** → Railway (with PostgreSQL database)
2. **Frontend** → Vercel

**Estimated Time**: 15-20 minutes

---

## Part 1: Backend Deployment (Railway)

### Step 1: Create Railway Account

1. Go to [railway.app](https://railway.app)
2. Click "Login" → "Login with GitHub"
3. Authorize Railway to access your GitHub

### Step 2: Create New Project

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Choose your `calendar-clone` repository
4. Select the `backend` directory (if monorepo)

### Step 3: Add PostgreSQL Database

1. In your project dashboard, click "+ New"
2. Select "Database" → "Add PostgreSQL"
3. Railway will automatically provision a database
4. Wait for deployment to complete (~30 seconds)

### Step 4: Configure Environment Variables

1. Click on your backend service
2. Go to "Variables" tab
3. Click "+ New Variable"
4. Add these variables:

```
NODE_ENV=production
DATABASE_URL=${{Postgres.DATABASE_URL}}
PORT=5000
CORS_ORIGIN=https://your-app-name.vercel.app
```

> **Note**: We'll update `CORS_ORIGIN` later with your actual Vercel URL

### Step 5: Configure Build Settings

1. Go to "Settings" tab
2. Under "Build"
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
3. Under "Root Directory"
   - Set to `/backend` (if using monorepo)
4. Save changes

### Step 6: Deploy Backend

1. Click "Deploy" button
2. Monitor build logs (usually takes 2-3 minutes)
3. Wait for "Build successful" message
4. Copy your backend URL (e.g., `https://calendar-backend-production.up.railway.app`)

### Step 7: Verify Backend

Test your backend API:

```bash
# Replace with your Railway URL
curl https://your-backend.railway.app/health
```

Expected response:
```json
{
  "success": true,
  "status": "ok",
  "message": "Server is running",
  "timestamp": "2025-10-27T...",
  "environment": "production"
}
```

✅ **Backend deployed successfully!**

---

## Part 2: Frontend Deployment (Vercel)

### Step 1: Create Vercel Account

1. Go to [vercel.com](https://vercel.com)
2. Click "Sign Up" → "Continue with GitHub"
3. Authorize Vercel

### Step 2: Import Project

1. Click "Add New..." → "Project"
2. Import your `calendar-clone` repository
3. Click "Import"

### Step 3: Configure Project

Vercel will auto-detect Next.js. Configure:

1. **Framework Preset**: Next.js (auto-detected ✓)
2. **Root Directory**: 
   - Click "Edit" next to Root Directory
   - Select `frontend` folder
3. **Build Command**: `npm run build` (auto-detected ✓)
4. **Output Directory**: `.next` (auto-detected ✓)
5. **Install Command**: `npm install` (auto-detected ✓)

### Step 4: Set Environment Variables

1. Expand "Environment Variables" section
2. Add variable:
   - **Name**: `NEXT_PUBLIC_API_URL`
   - **Value**: Your Railway backend URL (e.g., `https://your-backend.railway.app`)
3. Check all environments (Production, Preview, Development)

### Step 5: Deploy Frontend

1. Click "Deploy"
2. Wait for build to complete (2-3 minutes)
3. Watch the build logs
4. Wait for "Congratulations!" message

### Step 6: Get Your Frontend URL

1. Vercel provides URL: `https://your-app.vercel.app`
2. Copy this URL

### Step 7: Update Backend CORS

**Important!** Update your backend to allow requests from frontend:

1. Go back to Railway dashboard
2. Click on your backend service
3. Go to "Variables"
4. Update `CORS_ORIGIN` to your Vercel URL:
   ```
   CORS_ORIGIN=https://your-app.vercel.app
   ```
5. Railway will automatically redeploy backend

### Step 8: Test Production Site

1. Visit your Vercel URL: `https://your-app.vercel.app`
2. Verify calendar loads
3. Try these actions:
   - ✅ Create an event
   - ✅ Edit an event
   - ✅ Delete an event
   - ✅ Switch views (Month/Week/Day)
   - ✅ Drag and drop an event
   - ✅ Use keyboard shortcuts (M/W/D)
   - ✅ Test on mobile device

✅ **Frontend deployed successfully!**

---

## Part 3: Custom Domain (Optional)

### Add Custom Domain to Vercel

1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Enter your domain (e.g., `calendar.yourdomain.com`)
4. Click "Add"
5. Vercel provides DNS records to add

### Update DNS Records

Add these records at your domain provider:

**For subdomain (calendar.yourdomain.com):**
```
Type: CNAME
Name: calendar
Value: cname.vercel-dns.com
```

**For apex domain (yourdomain.com):**
```
Type: A
Name: @
Value: 76.76.21.21
```

### Update Backend CORS

1. Go to Railway → Backend → Variables
2. Update `CORS_ORIGIN`:
   ```
   CORS_ORIGIN=https://calendar.yourdomain.com
   ```

---

## 🔧 Troubleshooting

### Backend Issues

**Problem**: Backend won't start
- Check Railway logs for errors
- Verify `DATABASE_URL` is set correctly
- Ensure Prisma migrations ran (check logs for "prisma migrate")

**Problem**: CORS errors in browser console
- Verify `CORS_ORIGIN` matches your frontend URL exactly
- Check for typos (http vs https, trailing slashes)
- Railway takes ~30s to redeploy after variable changes

**Problem**: Database connection errors
- Ensure PostgreSQL service is running in Railway
- Check `DATABASE_URL` format is correct
- Verify database was provisioned successfully

### Frontend Issues

**Problem**: API requests failing (404/500)
- Verify `NEXT_PUBLIC_API_URL` is correct
- Check Railway backend is actually running
- Test backend health endpoint directly

**Problem**: Build fails on Vercel
- Check build logs for specific errors
- Verify all dependencies are in `package.json`
- Ensure `next.config.js` is valid
- Try building locally: `npm run build`

**Problem**: Events not loading
- Open browser DevTools → Network tab
- Check API requests are going to correct URL
- Verify backend CORS is configured
- Test backend directly with curl

### General Issues

**Problem**: Changes not appearing
- Clear browser cache (Cmd/Ctrl + Shift + R)
- Check if deployment completed
- Verify correct branch is deployed

**Problem**: Mobile not working
- Test on actual device, not just desktop resize
- Check console for errors
- Verify touch events aren't blocked

---

## 📊 Monitoring

### Set Up Monitoring (Optional)

**Vercel Analytics**
1. Go to Vercel dashboard → Your project
2. Click "Analytics" tab
3. Enable Web Analytics (free tier available)

**Railway Logs**
1. Go to Railway → Your service
2. Click "Logs" tab
3. Monitor for errors in real-time

**Uptime Monitoring**
Use services like:
- [UptimeRobot](https://uptimerobot.com) (free)
- [Better Uptime](https://betteruptime.com) (free tier)
- [Pingdom](https://www.pingdom.com)

---

## 🎉 Success Checklist

Before announcing your app:

- [ ] Backend health endpoint responding
- [ ] Frontend loads without errors
- [ ] All CRUD operations work
- [ ] Drag and drop functional
- [ ] Keyboard shortcuts work
- [ ] Mobile responsive
- [ ] No console errors
- [ ] Custom domain configured (if applicable)
- [ ] Monitoring set up
- [ ] README updated with live URLs

---

## 📈 Post-Deployment

### Share Your Work!

1. **Update README.md**
   - Replace placeholder URLs with actual URLs
   - Add screenshots/GIFs

2. **Social Media**
   - Share on Twitter/LinkedIn
   - Tag relevant communities
   - Show off key features

3. **Portfolio**
   - Add to your portfolio site
   - Highlight technologies used
   - Explain challenges overcome

4. **GitHub**
   - Add topics/tags to repository
   - Create a nice README banner
   - Add to GitHub profile

### Maintenance

**Regular Tasks:**
- Monitor Railway logs for errors
- Check Vercel analytics
- Update dependencies monthly
- Backup database regularly (Railway handles this)
- Review and respond to issues

**Scaling (If Needed):**
- Railway scales automatically
- Vercel scales automatically
- Consider Redis for caching if traffic grows
- Database optimization if queries slow

---

## 💰 Cost Estimates

**Free Tier (Perfect for portfolio projects):**

**Railway**
- $5 credit/month free
- Backend: ~$2-3/month
- PostgreSQL: ~$2/month
- **Total**: ~$4-5/month (covered by free credit)

**Vercel**
- Unlimited deployments
- 100GB bandwidth/month
- Perfect for personal projects
- **Total**: $0/month

**Total Monthly Cost**: $0-5 (Railway free credit covers most usage)

**Production Scaling:**
- Railway: $20-50/month for higher traffic
- Vercel Pro: $20/month (if needed)

---

## 🆘 Need Help?

- Check Railway docs: [docs.railway.app](https://docs.railway.app)
- Check Vercel docs: [vercel.com/docs](https://vercel.com/docs)
- Open GitHub issue
- Join Railway Discord
- Join Vercel Discord

---

**Congratulations!** Your Google Calendar Clone is now live! 🎊

Share your deployed app and be proud of what you've built! 🚀
