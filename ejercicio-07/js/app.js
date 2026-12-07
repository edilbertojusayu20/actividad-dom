const clave = document.querySelector('#clave');
const estado = document.querySelector('#estado');

clave.addEventListener('input', () => {
  const longitud = clave.value.length;
  estado.className = '';

  if (!longitud) {
    estado.textContent = 'Escribe una contraseña.';
  } else if (longitud < 6) {
    estado.textContent = 'Contraseña muy corta';
    estado.className = 'rojo';
  } else if (longitud <= 9) {
    estado.textContent = 'Contraseña aceptable';
    estado.className = 'amarillo';
  } else {
    estado.textContent = 'Contraseña fuerte';
    estado.className = 'verde';
  }
});

