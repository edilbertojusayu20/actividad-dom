let clics = 0;
const numero = document.querySelector('#numero');

function actualizarContador() {
  numero.textContent = clics;
  numero.classList.toggle('verde', clics >= 10);
}

document.querySelector('#sumar').addEventListener('click', () => {
  clics += 1;
  actualizarContador();
});

document.querySelector('#reiniciar').addEventListener('click', () => {
  clics = 0;
  actualizarContador();
});

