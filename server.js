const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const PORT = 3000;

// Porta serial (confirme no seu Arduino IDE ou gerenciador de dispositivos)
const PORTA_SERIAL = 'COM4';
const BAUDRATE = 9600;

// Servir arquivos estáticos (HTML, CSS, JS)
app.use(express.static('public'));

// Serial
const serial = new SerialPort({ path: PORTA_SERIAL, baudRate: BAUDRATE });
const parser = serial.pipe(new ReadlineParser({ delimiter: '\r\n' }));

// Recebe dados do Arduino
parser.on('data', (linha) => {
  console.log('[Arduino]:', linha);
  io.emit('estadoArduino', linha); // envia tudo

  if (linha.includes('ligada')) {
    io.emit('lampada', 'ligada');
  } else if (linha.includes('desligada')) {
    io.emit('lampada', 'desligada');
  }
});

// Envia comando HTTP para ativar o sistema
app.get('/start', (req, res) => {
  console.log('[Servidor] Enviando comando START para Arduino...');
  serial.write('START\n');
  res.send('Sistema ativado');
});

// WebSocket bidirecional
io.on('connection', (socket) => {
  console.log('Cliente conectado.');

  socket.on('comando', (cmd) => {
    console.log('[Web] Enviando para Arduino:', cmd);
    serial.write(cmd + '\n');
  });
});

server.listen(PORT, () => {
  console.log(`Servidor rodando em: http://localhost:${PORT}`);
});
