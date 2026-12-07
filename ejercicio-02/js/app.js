let n=0;const s=document.querySelector('#numero');function pintar(){s.textContent=n;s.classList.toggle('verde',n>=10)}document.querySelector('#sumar').onclick=()=>{n++;pintar()};document.querySelector('#reiniciar').onclick=()=>{n=0;pintar()};

