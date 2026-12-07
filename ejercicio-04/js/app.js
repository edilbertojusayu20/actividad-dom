const t=document.querySelector('#tarjeta'),colores={azul:'#dbeafe',verde:'#dcfce7',amarillo:'#fef3c7',rosa:'#fce7f3'};document.querySelector('#color').onchange=e=>t.style.backgroundColor=colores[e.target.value]||'';

