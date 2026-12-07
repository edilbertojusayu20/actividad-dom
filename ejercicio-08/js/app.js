const producto = document.querySelector('#producto');
const lista = document.querySelector('#lista');
const aviso = document.querySelector('#aviso');

document.querySelector('#agregar').addEventListener('click', () => {
  const nombre = producto.value.trim();

  if (!nombre) {
    aviso.textContent = 'Escribe un producto antes de agregarlo.';
    return;
  }

  const elemento = document.createElement('li');
  elemento.textContent = nombre;
  lista.append(elemento);
  producto.value = '';
  aviso.textContent = '';
  producto.focus();
});

