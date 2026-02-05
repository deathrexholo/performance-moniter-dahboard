# 🚀 Quick Start - 2 Minutes to Running Dashboard

## The Fastest Way

### Windows:
```bash
start.bat
```

### Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

That's it! Open `http://localhost:3001` and watch the metrics! 🎉

## Manual Start (if scripts don't work)

### Terminal 1 - Server:
```bash
cd server
npm install
npm start
```

### Terminal 2 - Dashboard:
```bash
npm install
npm run dev
```

### Terminal 3 - Mock Data:
```bash
cd server
node mock-data.js
```

## What You'll See

1. **Server** starts on port 3000
2. **Dashboard** opens at http://localhost:3001
3. **Mock data** sends metrics every 2 seconds
4. **Charts update** in real-time

## Success Criteria

The dashboard validates these automatically:
- ✅ 60-80% data reduction
- ✅ Load ratio ≤ 1.2
- ✅ Load time < 100ms
- ✅ Memory pressure low/medium

## Next Steps

1. ✅ Dashboard running? Great!
2. 📱 Integrate with your mobile app (see [SETUP.md](./SETUP.md))
3. 🚀 Deploy to production (see [README.md](./README.md))

## Troubleshooting

**Port already in use?**
- Change port in `vite.config.ts` (dashboard)
- Change port in `server/index.js` (server)

**Dependencies not installing?**
- Make sure Node.js 18+ is installed
- Try `npm cache clean --force`

**Dashboard shows "Waiting for metrics"?**
- Make sure server is running
- Make sure mock-data.js is running
- Check browser console for errors

## Need Help?

See [SETUP.md](./SETUP.md) for detailed setup instructions.
