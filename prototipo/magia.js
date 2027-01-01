// Capa interactiva: decora cada vista después de pintarla
const TIPOS=[['🍜','Comida'],['🍰','Postre'],['🎬','Película'],['🎧','Canción'],['📍','Lugar'],['🐶','Personaje'],['🎨','Hobby'],['✨','Otro']];
const h=(html)=>{const t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstChild};
const ponerTono=()=>{const a=S.animo[S.soy];cielo.tono=a?.d===hoy()?{mimos:1,hablar:2,espacio:3}[a.k]:0};

function burbujas(zona,q){
  const gustos=S.p[q].gustos;zona.className='burbujas';zona.style.setProperty('--c',`var(--${q})`);
  if(!gustos.length){zona.innerHTML='<span class="sub">Este cielo está vacío. Suelta aquí el primer gusto.</span>';return}
  zona.innerHTML='';const W=zona.clientWidth||300,H=280;
  const cosas=gustos.map((g,i)=>{const t=TIPOS.find(([e])=>g.startsWith(e+' ')),nombre=t?g.slice(t[0].length+1):g,d=Math.min(110,74+nombre.length*1.6);
    const el=h(`<button type="button" class="burbuja" style="--d:${d}px"><i>${t?t[0]:'✨'}</i>${esc(nombre)}</button>`);zona.append(el);
    const o={el,d,x:(i*97)%Math.max(1,W-d),y:(i*61)%(H-d),vx:(Math.random()-.5)*.8,vy:(Math.random()-.5)*.8,toma:null};
    el.addEventListener('pointerdown',e=>{o.toma=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)});
    el.addEventListener('pointermove',e=>{if(!o.toma)return;o.vx=e.clientX-o.toma[0];o.vy=e.clientY-o.toma[1];o.x+=o.vx;o.y+=o.vy;o.toma=[e.clientX,e.clientY];dibuja(o)});
    el.onpointerup=el.onpointercancel=()=>o.toma=null;
    el.addEventListener('click',()=>avisar(`A ${S.p[q].nombre} le gusta: ${nombre}`));return o});
  const dibuja=o=>{o.x=Math.max(0,Math.min(W-o.d,o.x));o.y=Math.max(0,Math.min(H-o.d,o.y));o.el.style.transform=`translate(${o.x}px,${o.y}px)`};
  (function paso(){if(!zona.isConnected)return;
    for(const o of cosas){if(!o.toma&&!quieto){o.x+=o.vx;o.y+=o.vy;if(o.x<=0||o.x>=W-o.d)o.vx*=-1;if(o.y<=0||o.y>=H-o.d)o.vy*=-1;const s=Math.hypot(o.vx,o.vy);if(s>.6){o.vx*=.97;o.vy*=.97}}dibuja(o)}
    // las burbujas se empujan entre sí
    for(let i=0;i<cosas.length;i++)for(let j=i+1;j<cosas.length;j++){const a=cosas[i],b=cosas[j],dx=b.x+b.d/2-a.x-a.d/2,dy=b.y+b.d/2-a.y-a.d/2,l=Math.hypot(dx,dy)||1,m=(a.d+b.d)/2;if(l<m){const ex=dx/l*.06,ey=dy/l*.06;a.vx-=ex;a.vy-=ey;b.vx+=ex;b.vy+=ey}}
    if(!quieto)requestAnimationFrame(paso)})();
}
function decorar(){
  const v=$('#vista');ponerTono();
  if(ruta==='inicio'&&isla){
    v.querySelector('.orbita').remove();v.querySelector('h1').nextElementSibling.textContent='Gira la isla con el dedo y toca un objeto para entrar.';
    const zona=h('<div></div>');v.querySelector('h1').nextElementSibling.after(zona);isla.montar(zona);
  }
  if(ruta==='mundos')for(const f of v.querySelectorAll('form[data-f=gusto]')){
    const q=f.dataset.q;burbujas(f.parentElement.querySelector('.chips'),q);
    f.prepend(h(`<fieldset class="tipos" aria-label="Tipo de gusto">${TIPOS.map(([e,n],i)=>`<label><input type="radio" name="tipo-${q}" value="${e}"${i?'':' checked'}><span aria-hidden="true">${e}</span>${n}</label>`).join('')}</fieldset>`));
  }
  if(ruta==='frasco'){const n=Math.min(40,S.frasco.length);
    v.querySelector('.sub').after(h(`<div class="frasco-vivo" role="img" aria-label="Frasco con ${S.frasco.length} notas">${Array.from({length:n},(_,i)=>`<i style="left:${12+(i*53)%72}%;top:${18+(i*37)%68}%;--x:${(i%5-2)*14}px;--y:${(i%3-1)*22}px;animation-delay:-${i*.7}s"></i>`).join('')}</div>`))}
}
const pintarBase=pintar;pintar=()=>{pintarBase();decorar()};
FORM.gusto=f=>{const i=$('#g-'+f.dataset.q),e=f.querySelector('.tipos input:checked');if(e&&i.value.trim())i.value=e.value+' '+i.value.trim()};

function chispas(simbolos,n=22){for(let i=0;i<n;i++){const s=h(`<span class="chispa" aria-hidden="true">${simbolos[i%simbolos.length]}</span>`),a=Math.random()*6.28,d=80+Math.random()*220;
  s.style.cssText=`left:50%;top:55%;--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-60}px;--r:${(Math.random()-.5)*200}deg`;document.body.append(s);setTimeout(()=>s.remove(),1500)}}
function sobre(c){
  const capa=h(`<div class="sobre-capa" role="dialog" aria-modal="true" aria-label="Carta de ${nom(c.de)}"><div class="sobre"><div class="hoja">${esc(c.texto)}<br><small>De ${nom(c.de)}</small></div><div class="cuerpo"></div><div class="tapa"></div></div><button>Guardar carta</button></div>`);
  const cerrar=()=>{capa.remove();removeEventListener('keydown',tecla)},tecla=e=>e.key==='Escape'&&cerrar();
  capa.querySelector('button').onclick=cerrar;addEventListener('keydown',tecla);document.body.append(capa);capa.querySelector('button').focus();
  setTimeout(()=>chispas(['✨','❄️','💜','💚']),1300);
}
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;
  if(b.dataset.a==='mimo')chispas(b.dataset.t.includes('beso')?['💋','💜','✨']:['🤗','💚','✨']);
  if(b.dataset.a==='abrir'){const c=S.cartas.find(c=>c.id===+b.dataset.id);if(c)sobre(c)}
  if(b.dataset.a==='animo')ponerTono();
});
// polaroids que siguen el dedo
addEventListener('pointermove',e=>{if(quieto)return;const p=e.target.closest?.('.polaroid');if(!p)return;const r=p.getBoundingClientRect();p.style.transform=`perspective(700px) rotateY(${((e.clientX-r.left)/r.width-.5)*14}deg) rotateX(${(.5-(e.clientY-r.top)/r.height)*14}deg)`});
addEventListener('pointerout',e=>{const p=e.target.closest?.('.polaroid');if(p&&!p.contains(e.relatedTarget))p.style.transform=''});
pintar();
