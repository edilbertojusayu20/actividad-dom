const nombre = document.querySelector('#nombre');
const profesion = document.querySelector('#profesion');
const foto = document.querySelector('#foto');

nombre.addEventListener('input', () => {
  document.querySelector('#nombre-vista').textContent =
    nombre.value.trim() || 'Tu nombre';
});

profesion.addEventListener('input', () => {
  document.querySelector('#profesion-vista').textContent =
    profesion.value.trim() || 'Tu profesión';
});

foto.addEventListener('change', () => {
  if (foto.value && foto.validity.valid) {
    document.querySelector('#imagen').src = foto.value;
  }
});

