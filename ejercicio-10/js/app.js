const mensajes = {
  roja: 'Detente',
  amarilla: 'Precaución',
  'verde-luz': 'Puedes avanzar'
};

document.querySelectorAll('[data-luz]').forEach((boton) => {
  boton.addEventListener('click', () => {
    document.querySelectorAll('.semaforo i').forEach((luz) => {
      luz.classList.remove('encendida');
    });

    document.getElementById(boton.dataset.luz).classList.add('encendida');
    document.querySelector('#estado').textContent =
      mensajes[boton.dataset.luz];
  });
});

