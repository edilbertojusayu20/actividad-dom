const botones = document.querySelectorAll('[data-nombre]');
const carrito = document.querySelector('#carrito');
const mensaje = document.querySelector('#mensaje');
let cantidad = 0;

botones.forEach((boton) => {
  boton.addEventListener('click', () => {
    cantidad += 1;
    carrito.textContent = cantidad;
    mensaje.textContent = `${boton.dataset.nombre} agregada al carrito.`;
  });
});
