#!/bin/bash

echo "🚀 Starting Performance Dashboard..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dashboard dependencies..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "📦 Installing server dependencies..."
    cd server && npm install && cd ..
fi

echo ""
echo "✅ Dependencies installed!"
echo ""
echo "Starting services..."
echo ""

# Start server in background
cd server
npm start &
SERVER_PID=$!
cd ..

# Wait for server to start
sleep 2

# Start dashboard
npm run dev &
DASHBOARD_PID=$!

# Start mock data
sleep 2
cd server
node mock-data.js &
MOCK_PID=$!
cd ..

echo ""
echo "✅ All services started!"
echo ""
echo "📊 Dashboard: http://localhost:3001"
echo "🔌 Server: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop all services"
echo ""

# Wait for Ctrl+C
trap "kill $SERVER_PID $DASHBOARD_PID $MOCK_PID 2>/dev/null; exit" INT
wait
