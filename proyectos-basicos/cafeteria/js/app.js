const botones = document.querySelectorAll('[data-producto]');
const contador = document.querySelector('#contador');
const mensaje = document.querySelector('#mensaje');
let cantidad = 0;

botones.forEach((boton) => {
  boton.addEventListener('click', () => {
    cantidad += 1;
    contador.textContent = cantidad;
    mensaje.textContent = `${boton.dataset.producto} agregado al pedido.`;
  });
});
