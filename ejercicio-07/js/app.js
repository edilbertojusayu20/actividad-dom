const c=document.querySelector('#clave'),s=document.querySelector('#estado');c.oninput=()=>{const n=c.value.length;s.className='';if(!n)s.textContent='Escribe una contraseña.';else if(n<6){s.textContent='Contraseña muy corta';s.className='rojo'}else if(n<=9){s.textContent='Contraseña aceptable';s.className='amarillo'}else{s.textContent='Contraseña fuerte';s.className='verde'}};

