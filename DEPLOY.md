# 🚀 Deployment Guide

## GitHub Repository Setup

This project is deployed to: https://github.com/deathrexholo/performance-moniter-dahboard

## Quick Deploy to GitHub

```bash
# Navigate to the project
cd temp-mobile-app/performance-dashboard

# Add all files
git add .

# Commit
git commit -m "Initial commit: Performance Monitoring Dashboard"

# Add remote
git remote add origin https://github.com/deathrexholo/performance-moniter-dahboard.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## Deploy Dashboard to Vercel

### Option 1: Via Vercel CLI
```bash
npm i -g vercel
vercel
```

### Option 2: Via Vercel Dashboard
1. Go to https://vercel.com
2. Click "New Project"
3. Import from GitHub: `deathrexholo/performance-moniter-dahboard`
4. Framework: Vite
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click "Deploy"

### Environment Variables on Vercel
Add these in Vercel dashboard:
- `VITE_WEBSOCKET_URL` = Your server URL (e.g., `https://your-server.railway.app`)

## Deploy Server to Railway

### Option 1: Via Railway CLI
```bash
cd server
npm i -g @railway/cli
railway init
railway up
```

### Option 2: Via Railway Dashboard
1. Go to https://railway.app
2. Click "New Project"
3. Select "Deploy from GitHub repo"
4. Choose `deathrexholo/performance-moniter-dahboard`
5. Set Root Directory: `server`
6. Click "Deploy"

### Get Server URL
After deployment, Railway will give you a URL like:
`https://your-app.railway.app`

Update your Vercel environment variable with this URL.

## Deploy Both with Docker

### Build Images
```bash
# Dashboard
docker build -t performance-dashboard .

# Server
docker build -t performance-server -f server/Dockerfile server/
```

### Run Containers
```bash
# Server
docker run -d -p 3000:3000 --name metrics-server performance-server

# Dashboard (update VITE_WEBSOCKET_URL)
docker run -d -p 80:80 --name metrics-dashboard performance-dashboard
```

## Deploy to Netlify

1. Go to https://netlify.com
2. Click "Add new site" → "Import an existing project"
3. Connect to GitHub: `deathrexholo/performance-moniter-dahboard`
4. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Environment variables:
   - `VITE_WEBSOCKET_URL` = Your server URL
6. Click "Deploy"

## Recommended Setup

**Dashboard**: Vercel (free, fast, easy)
**Server**: Railway (free tier, WebSocket support)

### Steps:
1. Push code to GitHub ✅
2. Deploy server to Railway → Get URL
3. Deploy dashboard to Vercel → Add server URL as env var
4. Done! 🎉

## Testing Deployment

After deployment:
1. Open your Vercel URL
2. Dashboard should show "Waiting for metrics..."
3. Send test metrics to your Railway server
4. Metrics should appear on dashboard

## Troubleshooting

### Dashboard shows "Disconnected"
- Check server is running
- Verify VITE_WEBSOCKET_URL is correct
- Check CORS settings on server

### CORS Errors
Update `server/index.js`:
```javascript
const io = new Server(httpServer, {
  cors: {
    origin: ['https://your-vercel-app.vercel.app'],
    methods: ['GET', 'POST']
  }
});
```

### WebSocket Connection Failed
- Ensure server supports WebSocket
- Railway and Heroku support WebSocket
- Some platforms may need additional config

## Custom Domain

### Vercel
1. Go to project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records

### Railway
1. Go to project settings
2. Click "Domains"
3. Add custom domain
4. Update DNS records

## Monitoring

After deployment, monitor:
- Vercel Analytics (dashboard performance)
- Railway Logs (server logs)
- Error tracking (add Sentry if needed)

## Cost Estimate

### Free Tier (Recommended for testing)
- **Vercel**: Free (100GB bandwidth/month)
- **Railway**: Free ($5 credit/month)
- **Total**: $0/month

### Paid Tier (For production)
- **Vercel Pro**: $20/month
- **Railway**: ~$5-10/month
- **Total**: ~$25-30/month

## Security

Before production:
1. Add authentication
2. Enable HTTPS only
3. Set up rate limiting
4. Add API keys
5. Whitelist CORS origins

## Next Steps

1. ✅ Push to GitHub
2. ⏳ Deploy server to Railway
3. ⏳ Deploy dashboard to Vercel
4. ⏳ Test with mock data
5. ⏳ Integrate with mobile app
6. ⏳ Monitor and optimize
