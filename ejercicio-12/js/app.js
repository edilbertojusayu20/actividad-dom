document.querySelector('#generar').addEventListener('click', () => {
  const numero = document.querySelector('#numero');
  const resultado = document.querySelector('#resultado');
  const aviso = document.querySelector('#aviso');

  resultado.replaceChildren();

  if (!numero.value || !Number.isFinite(Number(numero.value))) {
    aviso.textContent = 'Escribe un número para generar la tabla.';
    return;
  }

  aviso.textContent = '';
  const tabla = document.createElement('table');

  for (let i = 1; i <= 10; i += 1) {
    const fila = tabla.insertRow();
    fila.insertCell().textContent = numero.value + ' × ' + i;
    fila.insertCell().textContent = Number(numero.value) * i;
  }

  resultado.append(tabla);
});

