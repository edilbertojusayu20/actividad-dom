const nombre = document.querySelector('#nombre');
const salida = document.querySelector('#salida');

document.querySelector('#saludar').addEventListener('click', () => {
  const valor = nombre.value.trim();
  salida.textContent = valor
    ? '¡Hola, ' + valor + '! Bienvenida.'
    : 'Por favor, escribe tu nombre primero.';
});

