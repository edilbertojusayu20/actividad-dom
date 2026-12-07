const formulario = document.querySelector('#formulario');
const mensaje = document.querySelector('#mensaje');

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const nombre = document.querySelector('#nombre').value.trim();
  mensaje.textContent = `¡Gracias por escribir, ${nombre}! Este formulario es de ejemplo.`;
  formulario.reset();
});
