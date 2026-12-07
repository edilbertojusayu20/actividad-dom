const tareas = [];

function actualizarPendientes() {
  const pendientes = tareas.filter((tarea) => !tarea.completada).length;
  document.querySelector('#pendientes').textContent = pendientes;
}

function mostrarTareas() {
  const lista = document.querySelector('#lista');
  lista.replaceChildren();

  tareas.forEach((tarea) => {
    const elemento = document.createElement('li');
    const texto = document.createElement('span');
    const boton = document.createElement('button');

    elemento.className = tarea.completada ? 'completada' : '';
    elemento.title = 'Prioridad ' + tarea.prioridad.toLowerCase();
    texto.textContent = tarea.nombre + ' — Prioridad: ' + tarea.prioridad;
    boton.textContent = tarea.completada ? 'Completada' : 'Completar';
    boton.disabled = tarea.completada;

    boton.addEventListener('click', () => {
      tarea.completada = true;
      mostrarTareas();
    });

    elemento.append(texto, boton);
    lista.append(elemento);
  });

  actualizarPendientes();
}

document.querySelector('#agregar').addEventListener('click', () => {
  const campoTarea = document.querySelector('#tarea');
  const aviso = document.querySelector('#aviso');

  if (!campoTarea.value.trim()) {
    aviso.textContent = 'Escribe una tarea antes de agregarla.';
    return;
  }

  tareas.push({
    nombre: campoTarea.value.trim(),
    prioridad: document.querySelector('#prioridad').value,
    completada: false
  });

  campoTarea.value = '';
  aviso.textContent = '';
  mostrarTareas();
});

