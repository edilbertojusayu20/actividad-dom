const n=document.querySelector('#nombre'),s=document.querySelector('#salida');document.querySelector('#saludar').onclick=()=>{const v=n.value.trim();s.textContent=v?'¡Hola, '+v+'! Bienvenida.':'Por favor, escribe tu nombre primero.'};

