document.querySelector('#calcular').addEventListener('click', () => {
  const peso = document.querySelector('#peso');
  const estatura = document.querySelector('#estatura');
  const salida = document.querySelector('#salida');
  const valorPeso = Number(peso.value);
  const valorEstatura = Number(estatura.value);

  if (!peso.value || !Number.isFinite(valorPeso) || valorPeso <= 0) {
    salida.textContent = 'Escribe un peso válido en kilogramos.';
  } else if (!estatura.value || !Number.isFinite(valorEstatura) || valorEstatura <= 0) {
    salida.textContent = 'Escribe una estatura válida en metros.';
  } else {
    salida.textContent =
      'Tu IMC es ' + (valorPeso / (valorEstatura * valorEstatura)).toFixed(2);
  }
});

