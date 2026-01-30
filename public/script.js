const socket = io();
const lampada = document.getElementById('lampada');
const startBtn = document.getElementById('startBtn');

// Inicia o sistema
startBtn.addEventListener('click', () => {
  fetch('/start')  // Envio do GET para o servidor
    .then(response => response.text())
    .then(data => console.log(data));
});


socket.on('lampada', (estado) => {
  if (estado === 'ligada') {
    lampada.classList.remove('desligada');
    lampada.classList.add('ligada');
  } else {
    lampada.classList.remove('ligada');
    lampada.classList.add('desligada');
  }
});
