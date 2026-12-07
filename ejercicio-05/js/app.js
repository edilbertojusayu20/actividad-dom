const t=document.querySelector('#tarea');t.onkeydown=e=>{if(e.key==='Enter'&&t.value.trim()){document.querySelector('#salida').textContent='Nueva tarea: '+t.value.trim();t.value=''}};

