const tarea = document.querySelector('#tarea');

tarea.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter' && tarea.value.trim()) {
    document.querySelector('#salida').textContent =
      'Nueva tarea: ' + tarea.value.trim();
    tarea.value = '';
  }
});

