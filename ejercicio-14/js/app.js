let presupuesto = null;
let totalGastado = 0;

const formatoDinero = (valor) =>
  new Intl.NumberFormat('es-CO').format(valor);

function actualizarResumen() {
  const restante = presupuesto - totalGastado;
  const salidaRestante = document.querySelector('#restante');

  document.querySelector('#total').textContent = formatoDinero(presupuesto);
  document.querySelector('#gastado').textContent = formatoDinero(totalGastado);
  salidaRestante.textContent = formatoDinero(restante);
  salidaRestante.classList.toggle('rojo', restante < 0);
  document.querySelector('#exceso').textContent =
    restante < 0 ? 'Has superado tu presupuesto' : '';
}

document.querySelector('#guardar').addEventListener('click', () => {
  const campoPresupuesto = document.querySelector('#presupuesto');
  const valorPresupuesto = Number(campoPresupuesto.value);
  const aviso = document.querySelector('#aviso');

  if (
    !campoPresupuesto.value ||
    !Number.isFinite(valorPresupuesto) ||
    valorPresupuesto < 0
  ) {
    aviso.textContent = 'Escribe un presupuesto válido.';
    return;
  }

  presupuesto = valorPresupuesto;
  document.querySelector('#gastos-form').hidden = false;
  aviso.textContent = '';
  actualizarResumen();
});

document.querySelector('#agregar').addEventListener('click', () => {
  const nombreGasto = document.querySelector('#nombre-gasto');
  const valorGasto = document.querySelector('#valor-gasto');
  const aviso = document.querySelector('#aviso');
  const valor = Number(valorGasto.value);

  if (
    !nombreGasto.value.trim() ||
    !valorGasto.value ||
    !Number.isFinite(valor) ||
    valor < 0
  ) {
    aviso.textContent = 'Escribe un nombre y un valor válido para el gasto.';
    return;
  }

  const elemento = document.createElement('li');
  elemento.textContent =
    nombreGasto.value.trim() + ': $' + formatoDinero(valor);
  document.querySelector('#lista').append(elemento);
  totalGastado += valor;
  nombreGasto.value = '';
  valorGasto.value = '';
  aviso.textContent = '';
  actualizarResumen();
});

