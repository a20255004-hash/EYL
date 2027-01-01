// Secciones extra: meses, juegos, cápsulas, museo, mapa, anuario y respaldo
const ini={meses:{},frasco:[],temas:[],preguntas:{},puzzle:[],cupones:[],capsulas:[],museo:[],lugares:[],animo:{}};
for(const k in ini)S[k]??=ini[k];
const otroQ=()=>S.soy==='yo'?'el':'yo';
const uid=()=>Date.now()+Math.floor(Math.random()*1000);
const tit=(h,p)=>`<h1>${h}</h1><p class="sub">${p}</p>`;
const caja=(c,h,body)=>`<section class="caja ${c}"><h2>${h}</h2>${body}</section>`;
const campo=(id,l,extra='')=>`<label>${l}<input id="${id}" maxlength="120" ${extra}></label>`;
const area=(id,l,v='')=>`<label>${l}<textarea id="${id}" rows="3" maxlength="800" required>${esc(v)}</textarea></label>`;
const form=(f,body,btn,attr='')=>`<form data-f="${f}" ${attr}>${body}<button class="principal">${btn}</button></form>`;
const borra=(l,id)=>`<button data-a="borrar" data-l="${l}" data-id="${id}">Borrar</button>`;
const vacio=t=>`<p class="vacio">${t}</p>`;
const dicho=(q,t)=>`<div class="version" style="--c:var(--${q})"><b>${nom(q)}</b>${esc(t)}</div>`;
// Dos respuestas que solo se revelan cuando ambas existen
const doble=r=>r.yo&&r.el?dicho('yo',r.yo)+dicho('el',r.el):r[S.soy]?dicho(S.soy,r[S.soy])+`<p><small>Falta la respuesta de ${nom(otroQ())}.</small></p>`:r[otroQ()]?`<p><small>${nom(otroQ())} ya respondió. Responde para verlo.</small></p>`:'';

// Fechas de los meses (si empiezan un 31, se usa el último día del mes)
const masMeses=(f,n)=>{const [a,m,d]=f.split('-').map(Number),ult=new Date(Date.UTC(a,m+n,0)).getUTCDate();return new Date(Date.UTC(a,m-1+n,Math.min(d,ult))).toISOString().slice(0,10)};
const cumplidos=()=>{let n=0;while(n<1200&&masMeses(S.inicio,n+1)<=hoy())n++;return n};
const diasHasta=f=>Math.round((new Date(f)-new Date(hoy()))/864e5);

const SEMANA=['¿Qué momento de esta semana guardarías para siempre?','¿Qué hice que te hizo sentir querido o querida?','¿Qué canción te recuerda a nosotros y por qué?','¿Qué cita te gustaría repetir?','¿Qué te gustaría que hagamos con más calma?','¿Qué admiras de mí que no me hayas dicho?','¿Cómo sería un domingo perfecto juntos?'];
const semana=()=>Math.floor((Date.now()/864e5+3)/7);
const MANUAL=['Cuando estoy triste prefiero','No me gusta que','Me siento querido o querida cuando','Cuando me molesto necesito','Un detalle que me alegra el día'];
const ANIMOS={mimos:'Hoy necesito mimos',hablar:'Hoy quiero hablar',espacio:'Hoy necesito un ratito'};

extraInicio=()=>{
  const m=S.animo[otroQ()],n=S.inicio?cumplidos():0,f=S.inicio&&masMeses(S.inicio,n+1);
  const fiesta=S.inicio&&n>0&&masMeses(S.inicio,n)===hoy();
  return caja('c3','¿Cómo estás hoy?',`<div class="chips">${Object.entries(ANIMOS).map(([k,t])=>`<button data-a="animo" data-k="${k}" aria-pressed="${S.animo[S.soy]?.k===k&&S.animo[S.soy]?.d===hoy()}">${S.animo[S.soy]?.k===k&&S.animo[S.soy]?.d===hoy()?'✓ ':''}${t}</button>`).join('')}</div><p class="sub" style="margin-top:10px">${m?.d===hoy()?`${nom(otroQ())}: ${ANIMOS[m.k]}`:`${nom(otroQ())} aún no marcó nada hoy.`}</p>`)
   +caja('c3 papel',fiesta?`¡Cumplimos ${n} ${n===1?'mes':'meses'}!`:'Próximo mes juntos',f?`<p style="font:700 1.9rem var(--mano)">${diasHasta(f)===1?'Mañana':`Faltan ${diasHasta(f)} días`}</p><p><a href="#meses" style="color:inherit;font-weight:700">Ver nuestros meses</a></p>`:'<p class="sub">Pon la fecha de inicio aquí abajo.</p>');
};

vistas.meses=()=>{
  if(!S.inicio)return tit('Nuestros meses','Un capítulo por cada mes que cumplan.')+caja('papel','¿Desde cuándo están juntos?',`<label>Fecha de inicio<input type="date" id="inicio" max="${hoy()}"></label>`);
  const n=cumplidos();
  const cap=i=>{const a=masMeses(S.inicio,i),b=masMeses(S.inicio,i+1),m=S.meses[i+1]||{},rs=S.rec.filter(r=>r.fecha&&r.fecha>=a&&r.fecha<b);
    return `<details class="caja" ${i===n?'open':''}><summary style="cursor:pointer;font:700 1.4rem var(--display)">Mes ${i+1}${i===n?', en curso':''}</summary><p class="sub">Del ${fecha(a)} al ${fecha(b)}</p>
    ${m.foto?`<img src="${esc(m.foto)}" alt="Portada del mes ${i+1}" style="width:100%;border-radius:16px;margin-top:10px">`:''}
    ${['yo','el'].map(q=>m[q]?dicho(q,m[q]):'').join('')}
    <p style="margin-top:12px"><b>Recuerdos de este mes:</b> ${rs.map(r=>esc(r.titulo)).join(', ')||'todavía ninguno con fecha.'}</p>
    ${form('mes',area('mes-t'+(i+1),`Lo que quiero decirte de este mes (${nom(S.soy)})`,m[S.soy])+`<label>Foto de portada<input type="file" id="mes-f${i+1}" accept="image/*"></label>`,'Guardar mes '+(i+1),`data-n="${i+1}"`)}</details>`};
  return tit('Nuestros meses',`Mes ${n+1} juntos. El siguiente capítulo se abre el ${fecha(masMeses(S.inicio,n+1))}.`)+`<div style="display:grid;gap:14px;margin-top:20px">${Array.from({length:n+1},(_,k)=>cap(n-k)).join('')}</div>`;
};

vistas.mas=()=>tit('Todo lo nuestro','Elige a dónde ir.')+`<div class="menu">${[['planes','Planes','Citas, lista de deseos y ruleta'],['mundos','Mundos','Gustos, stickers y manual de cada uno'],['juegos','Para conocernos','Pregunta semanal y memoria'],['frasco','Frasco de gratitud','Notas que se abren cada mes'],['hablar','Hablemos luego','Temas para conversar con calma'],['cupones','Cupones','Vales para regalarse'],['capsulas','Cápsulas del tiempo','Para abrir en el futuro'],['museo','Museo','Objetos, frases y momentos'],['mapa','Nuestro mapa','Lugares que son nuestros'],['sonido','Banda sonora','Canciones de sus recuerdos'],['anuario','Anuario','Su año como un libro'],['respaldo','Mis datos','Copiar o borrar lo mío']].map(([h,t,d])=>`<a href="#${h}"><b>${t}</b><small>${d}</small></a>`).join('')}</div>`;

vistas.juegos=()=>{
  const w=semana(),r=S.preguntas[w]||{};
  return tit('Para conocernos','Las respuestas se ven cuando los dos contestan.')+`<div class="bento">
  ${caja('c3 papel','Pregunta de la semana',`<p style="font:700 1.6rem var(--mano)">${SEMANA[w%SEMANA.length]}</p>${doble(r)}${form('semana',area('q-sem','Tu respuesta',r[S.soy]),'Responder')}`)}
  ${caja('c3','Rompecabezas de memoria',`<p class="sub">¿Qué llevabas puesto? ¿Quién habló primero? Reconstruyan la escena.</p>${form('puzzle',campo('z-preg','Nueva pregunta','required placeholder="¿Dónde fue nuestro primer abrazo?"'),'Agregar pregunta')}${S.puzzle.map(z=>`<div class="item"><div style="width:100%"><b>${esc(z.preg)}</b>${doble(z)}${form('resp',campo('z-r'+z.id,'Lo que recuerdo',`required value="${esc(z[S.soy])}"`),'Guardar',`data-id="${z.id}"`)}</div>${borra('puzzle',z.id)}</div>`).join('')}`)}</div>`;
};
vistas.frasco=()=>{
  const mes=hoy().slice(0,7),abiertas=S.frasco.filter(x=>x.fecha.slice(0,7)<mes),cerradas=S.frasco.length-abiertas.length;
  return tit('Frasco de gratitud','Lo que guardan este mes se abre el mes que viene.')+`<div class="bento">${caja('c3 papel','Guardar una nota',form('frasco',area('f-t','Gracias por...'),'Meter al frasco'))}${caja('c3',`Dentro hay ${cerradas} ${cerradas===1?'nota sellada':'notas selladas'}`,abiertas.slice().reverse().map(x=>dicho(x.de,x.texto)+`<small>${fecha(x.fecha)}</small>`).join('')||vacio('Las primeras notas aparecerán el próximo mes.'))}</div>`;
};
vistas.hablar=()=>tit('Hablemos luego','Anota el tema ahora y conversen en persona cuando estén tranquilos.')+`<div class="bento">${caja('c2','Nuevo tema',form('tema',campo('t-t','Quiero hablar de','required'),'Anotar'))}${caja('c4 papel','Pendientes',S.temas.map(x=>`<div class="item"><div class="${x.hecho?'hecho':''}">${esc(x.texto)}<br><small>Propuesto por ${nom(x.de)}</small></div><div class="fila"><button data-a="tema" data-id="${x.id}">${x.hecho?'Reabrir':'Ya lo hablamos'}</button>${borra('temas',x.id)}</div></div>`).join('')||vacio('Nada pendiente.'))}</div>`;
vistas.cupones=()=>tit('Cupones','Regalos pequeños, sin fecha de vencimiento.')+`<div class="bento">${caja('c2','Regalar a '+nom(otroQ()),form('cupon',campo('u-t','Vale por','required placeholder="un masaje"'),'Regalar cupón'))}${caja('c4 papel','Talonario',S.cupones.map(x=>`<div class="item"><div class="${x.usado?'hecho':''}"><b>Vale por ${esc(x.texto)}</b><br><small>De ${nom(x.de)} para ${nom(x.de==='yo'?'el':'yo')}</small></div>${!x.usado&&x.de!==S.soy?`<button data-a="canje" data-id="${x.id}">Canjear</button>`:x.usado?'<small>Canjeado</small>':borra('cupones',x.id)}</div>`).join('')||vacio('Aún no hay cupones.'))}</div>`;
vistas.capsulas=()=>tit('Cápsulas del tiempo','Escriban hoy para ustedes del futuro.')+`<div class="bento">${caja('c3 papel','Sellar cápsula',form('capsula',campo('k-t','Nombre','required')+area('k-x','Contenido')+campo('k-f','Se abre el',`type="date" required min="${masMeses(hoy(),1)}"`),'Sellar'))}${caja('c3','Guardadas',S.capsulas.map(x=>`<div class="item"><div style="width:100%"><b>${esc(x.titulo)}</b><br>${x.abre<=hoy()?dicho(x.de,x.texto):`<small>Sellada. Faltan ${diasHasta(x.abre)} días.</small>`}</div></div>`).join('')||vacio('No hay cápsulas todavía.'))}</div>`;
vistas.museo=()=>tit('Museo de nosotros','Un boleto, una frase, una servilleta: cada pieza con su historia.')+`<div class="bento">${caja('','Nueva pieza',form('museo','<label>Tipo<select id="o-tipo"><option>Objeto</option><option>Frase</option><option>Momento</option></select></label>'+campo('o-t','Nombre o frase','required')+area('o-h','Su historia')+'<label>Foto<input type="file" id="o-f" accept="image/*"></label>','Exhibir'))}</div><div class="recuerdos">${S.museo.map(o=>`<article class="polaroid">${o.foto?`<img src="${esc(o.foto)}" alt="${esc(o.titulo)}">`:`<div class="sin-foto">${esc(o.titulo)}</div>`}<h3 style="margin-top:10px">${esc(o.titulo)}</h3><small>${esc(o.tipo)}</small><p>${esc(o.historia)}</p>${borra('museo',o.id)}</article>`).join('')||vacio('La primera sala está vacía.')}</div>`;
vistas.mapa=()=>tit('Nuestro mapa','Escribe el lugar y toca el mapa donde quieras ponerlo. No usa tu ubicación.')+`<div class="bento">${caja('','Lugares',campo('l-n','Nombre del lugar','placeholder="La banca del parque"')+`<div class="mapa" data-a="pin" role="button" tabindex="0" aria-label="Colocar el lugar en el mapa">${S.lugares.map(l=>`<span class="pin" style="left:${+l.x}%;top:${+l.y}%">${esc(l.n)}</span>`).join('')}</div>${S.lugares.map(l=>`<div class="item"><div>${esc(l.n)}</div>${borra('lugares',l.id)}</div>`).join('')}`)}</div>`;
vistas.sonido=()=>{const c=S.rec.filter(r=>r.cancion);return tit('Banda sonora','Se llena con la canción de cada recuerdo.')+`<div class="bento">${caja('papel','Pistas',c.map((r,i)=>`<div class="item"><div><b>${i+1}. ${esc(r.cancion)}</b><br><small>${esc(r.titulo)}</small></div><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(r.cancion)}" target="_blank" rel="noopener" style="color:inherit">Buscar en YouTube</a></div>`).join('')||vacio('Agrega una canción al guardar un recuerdo.'))}</div>`};
vistas.anuario=()=>{const r=S.rec.slice().sort((a,b)=>(a.fecha||'9').localeCompare(b.fecha||'9'));return tit('Anuario','Desliza para pasar las páginas.')+`<div class="libro" tabindex="0"><article class="polaroid"><div class="sin-foto">Nuestro primer año</div><h3 style="margin-top:10px">${nom('yo')} y ${nom('el')}</h3><small>${r.length} recuerdos, ${S.museo.length} piezas de museo, ${S.lugares.length} lugares</small></article>${r.map(polaroid).join('')}</div>`};
vistas.respaldo=()=>tit('Mis datos','Lo que escribes es tuyo. Puedes llevarte una copia o borrarlo.')+`<div class="bento">${caja('c3','Copia de respaldo','<p class="sub">Copia todo lo guardado en este dispositivo.</p><div class="fila" style="margin-top:12px"><button class="principal" data-a="copiar">Copiar respaldo</button></div><textarea id="copia" rows="4" readonly hidden></textarea>')}${caja('c3',`Borrar lo de ${nom(S.soy)}`,'<p class="sub">Quita tus textos, gustos y adornos. Lo de la otra persona se queda. No se puede deshacer.</p><div class="fila" style="margin-top:12px"><button data-a="borrarMio">Borrar lo mío</button></div>')}</div>`;

// Ruleta de citas y manual de cada uno, añadidos a vistas existentes
let elegida='';
const planesBase=vistas.planes;
vistas.planes=()=>planesBase()+`<div class="bento">${caja('','Ruleta de citas',`<p style="font:700 2rem var(--mano)" aria-live="polite">${esc(elegida)||'¿Qué hacemos?'}</p><button class="principal" data-a="ruleta">Girar</button>`)}</div>`;
const mundosBase=vistas.mundos;
vistas.mundos=()=>mundosBase()+`<div class="bento">${['yo','el'].map(q=>{const m=S.p[q].manual||{};return caja('c3 papel','Manual de '+nom(q),q===S.soy?form('manual',MANUAL.map((t,i)=>campo('man'+i,t,`value="${esc(m[i])}"`)).join(''),'Guardar mi manual'):MANUAL.map((t,i)=>m[i]?`<p style="margin-top:10px"><small>${t}</small><br>${esc(m[i])}</p>`:'').join('')||vacio('Todavía no lo escribió.'))}).join('')}</div>`;

Object.assign(FORM,{
  async mes(f){const n=f.dataset.n,foto=await leerFoto($('#mes-f'+n).files[0]),m=S.meses[n]??={};m[S.soy]=val('mes-t'+n);if(foto)m.foto=foto;avisar('Mes guardado')},
  semana(){(S.preguntas[semana()]??={})[S.soy]=val('q-sem')},
  puzzle(){S.puzzle.push({id:uid(),preg:val('z-preg'),yo:'',el:''})},
  resp(f){const z=S.puzzle.find(x=>x.id===+f.dataset.id);z[S.soy]=val('z-r'+z.id)},
  frasco(){S.frasco.push({id:uid(),de:S.soy,texto:val('f-t'),fecha:hoy()});avisar('Guardada en el frasco')},
  tema(){S.temas.push({id:uid(),de:S.soy,texto:val('t-t')})},
  cupon(){S.cupones.push({id:uid(),de:S.soy,texto:val('u-t')});avisar('Cupón regalado')},
  capsula(){S.capsulas.push({id:uid(),de:S.soy,titulo:val('k-t'),texto:val('k-x'),abre:val('k-f')});avisar('Cápsula sellada')},
  async museo(){S.museo.unshift({id:uid(),tipo:val('o-tipo'),titulo:val('o-t'),historia:val('o-h'),foto:await leerFoto($('#o-f').files[0])})},
  manual(){S.p[S.soy].manual=MANUAL.map((_,i)=>val('man'+i));avisar('Manual guardado')}
});
let ultimoClic=null;
addEventListener('click',e=>ultimoClic=e,true);
Object.assign(CLICK,{
  animo(b){S.animo[S.soy]={k:b.dataset.k,d:hoy()}},
  tema(b,id){const x=S.temas.find(t=>t.id===id);x.hecho=!x.hecho},
  canje(b,id){S.cupones.find(c=>c.id===id).usado=true;volar();avisar('Cupón canjeado')},
  ruleta(){const l=S.planes.filter(p=>!p.hecho);if(!l.length){avisar('Agrega planes primero');return false}elegida=l[Math.floor(Math.random()*l.length)].titulo},
  pin(b){const n=val('l-n');if(!n){avisar('Escribe primero el nombre del lugar');return false}const r=b.getBoundingClientRect(),c=ultimoClic?.clientX;S.lugares.push({id:uid(),n,x:c?(c-r.left)/r.width*100:50,y:c?(ultimoClic.clientY-r.top)/r.height*100:50});delete drafts['l-n']},
  copiar(){const t=JSON.stringify(S),a=$('#copia'),falla=()=>{a.hidden=false;a.value=t;a.select();avisar('Selecciona el texto y cópialo')};navigator.clipboard?navigator.clipboard.writeText(t).then(()=>avisar('Respaldo copiado'),falla):falla();return false},
  borrarMio(b){
    if(!b.dataset.ok){b.dataset.ok=1;b.textContent='Toca otra vez para borrar';return false}
    const q=S.soy;Object.assign(S.p[q],{gustos:[],stickers:[],manual:[]});
    for(const l of[S.rec,S.puzzle,Object.values(S.meses),Object.values(S.preguntas)])for(const x of l)x[q]='';
    for(const k of['frasco','temas','cupones','capsulas','cartas'])S[k]=S[k].filter(x=>x.de!==q);
    delete S.animo[q];avisar('Lo tuyo se borró')}
});
addEventListener('keydown',e=>{if(e.target.matches('.mapa')&&(e.key==='Enter'||e.key===' ')){e.preventDefault();ultimoClic=null;e.target.click()}});
pintar();
