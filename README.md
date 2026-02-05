# 📊 Performance Monitoring Dashboard

[![Deploy to Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/deathrexholo/performance-moniter-dahboard)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/deathrexholo/performance-moniter-dahboard)

Real-time performance monitoring dashboard for lazy loading metrics from your mobile app.

> **Live Demo**: Coming soon after deployment

## ✨ Features

- 📊 **Real-time metrics visualization** - Live updates via WebSocket
- 📈 **Historical data tracking** - Track performance over time
- 🚨 **Automated alerts** - Get notified of performance issues
- ✅ **Success criteria validation** - Automatic validation of performance goals
- 📱 **Responsive design** - Works on desktop and mobile
- 🎨 **Beautiful charts** - Powered by Recharts
- 🔄 **Mock data support** - Test without mobile app integration

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies

```bash
npm install
cd server && npm install && cd ..
```

### 2. Start Server

```bash
cd server
npm start
```

### 3. Start Dashboard (in new terminal)

```bash
npm run dev
```

### 4. Send Mock Data (in new terminal)

```bash
cd server
node mock-data.js
```

Open `http://localhost:3001` and watch the metrics flow! 🎉

## 📖 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 2 minutes
- **[SETUP.md](./SETUP.md)** - Complete setup guide with mobile app integration
- **[FEATURES.md](./FEATURES.md)** - Detailed feature documentation
- **[PROJECT_SUMMARY.md](./PROJECT_SUMMARY.md)** - Complete project overview

## 📊 What You'll See

### Key Metrics
- **Data Reduction**: 60-80% target (bytes saved)
- **Load Time**: <100ms average target
- **Load Ratio**: ≤1.2 target (loaded/rendered)
- **Memory Pressure**: Low/Medium target

### Charts
- Data usage over time (line chart)
- Load time distribution (bar chart)
- Network quality distribution (pie chart)
- Load ratio gauge (circular gauge)
- Memory pressure alerts

### Alerts
- Automatic threshold monitoring
- Real-time notifications
- Success criteria validation
- Dismissible alerts

## 🔌 Mobile App Integration

Add this to your mobile app to send metrics:

```typescript
// Send metrics every 5 seconds
const sendMetrics = async (metrics: PerformanceMetrics) => {
  await fetch('http://your-server:3000/api/metrics', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(metrics)
  });
};
```

See [SETUP.md](./SETUP.md) for complete integration guide.

## 🚀 Deployment

### Vercel (Recommended for Dashboard)
```bash
npm i -g vercel
vercel
```

### Railway (Recommended for Server)
```bash
npm i -g @railway/cli
railway init
railway up
```

### Docker
```bash
docker build -t performance-dashboard .
docker run -p 80:80 performance-dashboard
```

See [SETUP.md](./SETUP.md) for more deployment options.

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, TailwindCSS
- **Charts**: Recharts
- **State**: Zustand
- **Real-time**: Socket.io
- **Build**: Vite
- **Server**: Express, Node.js

## 📁 Project Structure

```
performance-dashboard/
├── src/              # Dashboard React app
├── server/           # WebSocket server
├── public/           # Static assets
└── docs/             # Documentation
```

## Architecture

```
Mobile App → WebSocket Server → Dashboard
```

The dashboard connects to a WebSocket server that receives metrics from your mobile app and broadcasts them in real-time.

## Metrics Tracked

### Data Usage
- Total bytes loaded
- Bytes saved vs baseline
- Data reduction percentage

### Load Performance
- Average load time
- P50, P95, P99 percentiles
- Load time trends

### Load Efficiency
- Load ratio (loaded/rendered)
- Images in viewport
- Cache hit rate

### Network Quality
- Connection type distribution
- Quality impact on performance

### Memory
- Memory pressure levels
- Concurrent loads
- Queue depth

## Success Criteria

The dashboard automatically validates:
- ✅ 60-80% data reduction
- ✅ Load ratio ≤ 1.2
- ✅ Average load time < 100ms
- ✅ Memory pressure low/medium

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Deployment

### Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Netlify

1. Connect your repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Docker

```bash
docker build -t performance-dashboard .
docker run -p 3001:3001 performance-dashboard
```

## WebSocket Server Setup

You'll need a WebSocket server to receive metrics from your mobile app. See `server/` directory for a simple Node.js implementation.

## License

MIT


## 🌐 Repository

- **GitHub**: https://github.com/deathrexholo/performance-moniter-dahboard
- **Issues**: https://github.com/deathrexholo/performance-moniter-dahboard/issues
- **Discussions**: https://github.com/deathrexholo/performance-moniter-dahboard/discussions

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

Built with React, TypeScript, TailwindCSS, Recharts, and Socket.io

---

**⭐ Star this repo if you find it useful!**
