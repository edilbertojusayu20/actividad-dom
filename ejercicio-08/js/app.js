const p=document.querySelector('#producto'),l=document.querySelector('#lista'),a=document.querySelector('#aviso');document.querySelector('#agregar').onclick=()=>{if(!p.value.trim()){a.textContent='Escribe un producto antes de agregarlo.';return}const li=document.createElement('li');li.textContent=p.value.trim();l.append(li);p.value='';a.textContent='';p.focus()};

