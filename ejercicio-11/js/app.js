document.querySelector('#formulario').addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nombre = document.querySelector('#nombre').value.trim();
  const correo = document.querySelector('#correo').value.trim();
  const edadTexto = document.querySelector('#edad').value;
  const edad = Number(edadTexto);
  const correoValido = correo.includes('@');
  const edadValida = edadTexto && Number.isFinite(edad) && edad >= 18;

  document.querySelector('#error-nombre').textContent =
    nombre ? '' : 'Escribe tu nombre';
  document.querySelector('#error-correo').textContent =
    correoValido ? '' : 'Escribe un correo válido';
  document.querySelector('#error-edad').textContent =
    edadValida ? '' : 'Debes tener 18 años o más';

  document.querySelector('#exito').textContent =
    nombre && correoValido && edadValida
      ? 'Registro completado correctamente'
      : '';
});

