const principal = document.querySelector('#principal');
const titulo = document.querySelector('#titulo');

document.querySelectorAll('.mini').forEach((miniatura) => {
  miniatura.addEventListener('click', () => {
    const nombre = miniatura.dataset.nombre;
    const color = miniatura.dataset.color;

    principal.src =
      'https://placehold.co/800x450/' +
      color +
      '/19345c?text=' +
      encodeURIComponent(nombre);
    principal.alt = nombre;
    titulo.textContent = nombre;

    document.querySelectorAll('.mini').forEach((elemento) => {
      elemento.classList.remove('activa');
    });

    miniatura.classList.add('activa');
  });
});

