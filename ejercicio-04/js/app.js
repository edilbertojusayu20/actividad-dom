const tarjeta = document.querySelector('#tarjeta');
const colores = {
  azul: '#dbeafe',
  verde: '#dcfce7',
  amarillo: '#fef3c7',
  rosa: '#fce7f3'
};

document.querySelector('#color').addEventListener('change', (evento) => {
  tarjeta.style.backgroundColor = colores[evento.target.value] || '';
});

