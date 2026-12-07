const m={roja:'Detente',amarilla:'Precaución','verde-luz':'Puedes avanzar'};document.querySelectorAll('[data-luz]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.semaforo i').forEach(x=>x.classList.remove('encendida'));document.getElementById(b.dataset.luz).classList.add('encendida');document.querySelector('#estado').textContent=m[b.dataset.luz]});

