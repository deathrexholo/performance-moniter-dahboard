import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Store connected clients
let connectedClients = 0;

// API endpoint to receive metrics from mobile app
app.post('/api/metrics', (req, res) => {
  const metrics = req.body;
  console.log('Received metrics:', metrics);
  
  // Broadcast to all connected dashboard clients
  io.emit('metrics', metrics);
  
  res.json({ success: true });
});

// WebSocket connection handling
io.on('connection', (socket) => {
  connectedClients++;
  console.log(`Dashboard connected. Total clients: ${connectedClients}`);
  
  socket.on('disconnect', () => {
    connectedClients--;
    console.log(`Dashboard disconnected. Total clients: ${connectedClients}`);
  });
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    connectedClients,
    timestamp: Date.now()
  });
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`🚀 Performance Dashboard Server running on port ${PORT}`);
  console.log(`📊 Dashboard WebSocket: ws://localhost:${PORT}`);
  console.log(`📡 Metrics API: http://localhost:${PORT}/api/metrics`);
});
