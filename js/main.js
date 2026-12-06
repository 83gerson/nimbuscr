(function(){
  var m=document.getElementById('menu'),l=document.getElementById('lista');
  if(m){m.addEventListener('click',function(){var o=l.classList.toggle('open');m.setAttribute('aria-expanded',o)})}

  var T={
    'NCR-1001':{o:'San José',d:'Limón',e:'En tránsito',p:['Recolectado en San José','Centro de distribución Cartago','En ruta hacia Limón']},
    'NCR-1002':{o:'Heredia',d:'Liberia',e:'Entregado',p:['Recolectado en Heredia','Centro de distribución Alajuela','En ruta hacia Liberia','Entregado al destinatario']},
    'NCR-1003':{o:'Cartago',d:'Puntarenas',e:'Recolectado',p:['Recolectado en Cartago']}
  };
  var f=document.getElementById('f-rastreo');
  if(f){f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var c=document.getElementById('codigo').value.trim().toUpperCase(),r=document.getElementById('resultado'),t=T[c];
    r.textContent='';
    if(!t){r.className='msg err';r.textContent='No se encontró el envío "'+c+'". Pruebe con NCR-1001, NCR-1002 o NCR-1003.';return}
    r.className='box';
    var h=document.createElement('h3');h.textContent=c+' · '+t.o+' → '+t.d+' · Estado: '+t.e;r.appendChild(h);
    var u=document.createElement('ul');u.className='line';
    t.p.forEach(function(s,i){var li=document.createElement('li');li.textContent=s;li.className='done';u.appendChild(li)});
    r.appendChild(u);
  })}

  var q=document.getElementById('f-cotiza');
  if(q){q.addEventListener('submit',function(ev){
    ev.preventDefault();
    var o=document.getElementById('res'),n=q.nombre.value.trim(),c=q.correo.value.trim(),p=parseFloat(q.peso.value);
    if(n.length<3||!/^\S+@\S+\.\S+$/.test(c)||!(p>0)){o.className='msg err';o.textContent='Revise nombre, correo y peso.';return}
    var tarifa={nacional:350,regional:900,internacional:2200}[q.servicio.value];
    var total=Math.round(p*tarifa);
    o.className='msg ok';
    o.textContent='Gracias, '+n+'. Cotización simulada: ₡'+total.toLocaleString('es-CR')+' (referencia). Le contactaremos a '+c+'.';
    q.reset();
  })}
})();
