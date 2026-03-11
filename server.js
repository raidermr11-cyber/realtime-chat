const express = require('express');
const http = require('http');
const { Server } = require("socket.io");
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

io.on('connection', (socket) => {
  console.log('✅ Someone connected');
  io.emit('online-update', io.sockets.sockets.size);

  socket.on('disconnect', () => {
    console.log('❌ Someone disconnected');
    io.emit('online-update', io.sockets.sockets.size);
  });

  socket.on('chat message', (data) => {
    io.emit('chat message', data);
  });
});

server.listen(3000, () => {
  console.log('🚀 Server running → http://localhost:3000');
});
