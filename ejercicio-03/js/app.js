const texto = document.querySelector('#texto');
const vista = document.querySelector('#vista');

texto.addEventListener('input', () => {
  vista.textContent = texto.value || 'Tu texto aparecerá aquí.';
});

