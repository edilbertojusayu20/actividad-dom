const t=document.querySelector('#texto'),v=document.querySelector('#vista');t.oninput=()=>v.textContent=t.value||'Tu texto aparecerá aquí.';

