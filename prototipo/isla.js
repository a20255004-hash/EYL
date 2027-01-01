// Isla 3D: cada objeto es la puerta a una sección
const isla=(()=>{
  const T=window.THREE;if(!T)return null;
  let ren;try{ren=new T.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
  const caja=document.createElement('div');caja.className='isla';
  ren.setPixelRatio(Math.min(devicePixelRatio,2));caja.append(ren.domElement);
  const esc3=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,100),mundo=new T.Group();esc3.add(mundo);
  esc3.add(new T.HemisphereLight(0xbfd4ff,0x3a2266,.85));
  const luna=new T.DirectionalLight(0xffffff,.55);luna.position.set(4,8,5);esc3.add(luna);
  const verde=new T.PointLight(0x6ee7a8,.9,14);verde.position.set(-5,3,2);esc3.add(verde);
  const morado=new T.PointLight(0xb58cff,1.1,14);morado.position.set(5,2,-2);esc3.add(morado);
  const mat=(color,o={})=>new T.MeshStandardMaterial({color,flatShading:true,roughness:.8,...o});
  const luz=color=>mat(color,{emissive:color,emissiveIntensity:.85});
  const pon=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o};
  const cil=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s),bola=(r,s=10)=>new T.SphereGeometry(r,s,s),cubo=(a,b,c)=>new T.BoxGeometry(a,b,c),cono=(r,h,s=8)=>new T.ConeGeometry(r,h,s);
  // suelo flotante
  pon(mundo,cil(4,3.7,.5,28),mat(0xeaf1ff),0,-.25,0);
  pon(mundo,cono(3.7,3,11),mat(0x2b2156),0,-2,0).rotation.x=Math.PI;
  pon(mundo,cil(1.05,1.05,.04,24),mat(0x7fc8ff,{roughness:.15,metalness:.35}),0,.02,0);
  const pino=(g,x,z,s=1)=>{pon(g,cil(.07*s,.09*s,.3*s),mat(0x5a3d33),x,.15*s,z);for(let i=0;i<3;i++){pon(g,cono((.46-i*.11)*s,.55*s),mat(0x1f7a5c),x,(.5+i*.32)*s,z);pon(g,cono((.2-i*.04)*s,.14*s),mat(0xf4f8ff),x,(.74+i*.32)*s,z)}};
  for(const[a,r,s]of[[.35,3.4,.8],[1.4,3.5,1],[2.5,3.45,.7],[3.6,3.5,.9],[4.5,3.4,.75],[5.5,3.55,1]])pino(mundo,Math.cos(a)*r,Math.sin(a)*r,s);
  const puertas=[],vivos=[];
  function sitio(ruta,nombre,ang,radio,alto,armar){
    const g=new T.Group();g.position.set(Math.sin(ang)*radio,0,Math.cos(ang)*radio);g.rotation.y=ang;armar(g);mundo.add(g);g.userData.ruta=ruta;
    const a=document.createElement('a');a.className='marcador';a.href='#'+ruta;a.textContent=nombre;caja.append(a);
    a.addEventListener('click',e=>{e.preventDefault();ir(g)});puertas.push({g,a,alto});
  }
  const P=Math.PI*2/10;
  sitio('mundos','Nuestros mundos',0,2.5,1.5,g=>{pon(g,cubo(.95,.65,.75),mat(0x6d4bb5),0,.33,0);const t=pon(g,cono(.82,.6,4),mat(0xf4f8ff),0,.95,0);t.rotation.y=Math.PI/4;pon(g,cubo(.2,.2,.05),luz(0xffd98a),-.22,.38,.39);pon(g,cubo(.2,.2,.05),luz(0xffd98a),.22,.38,.39);pon(g,cubo(.13,.3,.13),mat(0x3b2a6e),.28,1.05,-.1)});
  sitio('recuerdos','Recuerdos',P,2.45,1.95,g=>{pino(g,0,0,1.55);[0xb58cff,0x6ee7a8,0xffd98a,0xff9ecb,0x8ecbff].forEach((c,i)=>{const a=i*1.26,y=.7+i*.22,r=.62-i*.08;const f=pon(g,cubo(.22,.26,.03),mat(0xfffaf0),Math.sin(a)*r,y,Math.cos(a)*r);f.rotation.y=a;pon(f,cubo(.17,.16,.01),luz(c),0,.02,.02);vivos.push(t=>f.rotation.z=Math.sin(t*1.6+i)*.16)})});
  sitio('cartas','Buzón',P*2,2.5,1.35,g=>{pon(g,cil(.06,.06,.7),mat(0x5a3d33),0,.35,0);pon(g,cubo(.55,.34,.34),mat(0xb58cff),0,.85,0);const t=pon(g,cil(.17,.17,.55,14),mat(0xb58cff),0,1.02,0);t.rotation.z=Math.PI/2;pon(g,cubo(.05,.32,.05),luz(0xff7aa8),.3,1.05,.1);const av=new T.Group();g.add(av);pon(av,bola(.11),mat(0xffffff));const alas=[-1,1].map(s=>pon(av,cubo(.22,.02,.12),mat(0xdfe8ff),s*.15,0,0));vivos.push(t=>{av.position.set(Math.cos(t)*.65,1.45+Math.sin(t*2)*.1,Math.sin(t)*.65);av.rotation.y=-t;alas.forEach((a,i)=>a.rotation.z=Math.sin(t*14)*.7*(i?1:-1))})});
  sitio('frasco','Frasco',P*3,2.45,1.2,g=>{pon(g,cil(.36,.36,.75,16),mat(0xbfefff,{transparent:true,opacity:.28}),0,.4,0);pon(g,cil(.28,.28,.12,16),mat(0x8a6bd1),0,.85,0);for(let i=0;i<9;i++){const l=pon(g,bola(.035,6),luz(0xd8ff9a));vivos.push(t=>l.position.set(Math.sin(t*.8+i*2)*.23,.4+Math.sin(t*1.1+i*1.7)*.28,Math.cos(t*.9+i*3)*.23))}});
  sitio('juegos','Para conocernos',P*4,2.5,1.35,g=>{[[-.28,0xb58cff],[.28,0x6ee7a8]].forEach(([x,c],i)=>{const m=new T.Group();m.position.x=x;g.add(m);pon(m,bola(.28),mat(0xffffff),0,.27,0);pon(m,bola(.19),mat(0xffffff),0,.66,0);pon(m,cil(.16,.18,.08),mat(c),0,.53,0);pon(m,cono(.04,.18),mat(0xff9a4a),0,.67,.23).rotation.x=Math.PI/2;pon(m,bola(.025,6),mat(0x111122),-.07,.73,.17);pon(m,bola(.025,6),mat(0x111122),.07,.73,.17);pon(m,cono(.13,.24),mat(c),0,.92,0);vivos.push(t=>m.rotation.z=Math.sin(t*1.4+i*3)*.08)})});
  sitio('hablar','Hablemos luego',P*5,2.4,1.1,g=>{for(let i=0;i<4;i++){const l=pon(g,cil(.07,.07,.7),mat(0x6a4535),0,.08,0);l.rotation.z=Math.PI/2;l.rotation.y=i*.8}const f=pon(g,cono(.2,.55,7),luz(0xff9a4a),0,.4,0),f2=pon(g,cono(.12,.34,6),luz(0xffe08a),0,.32,.08);const L=new T.PointLight(0xff9a4a,1.4,4);L.position.y=.6;g.add(L);vivos.push(t=>{f.scale.y=1+Math.sin(t*11)*.15;f2.scale.y=1+Math.cos(t*14)*.22;L.intensity=1.2+Math.sin(t*17)*.3})});
  sitio('planes','Planes',P*6,2.5,1.45,g=>{pon(g,cil(.05,.06,1.1),mat(0x5a3d33),0,.55,0);[[1,.18,0x6ee7a8],[.72,-.18,0xb58cff]].forEach(([y,x,c])=>pon(g,cubo(.6,.2,.07),mat(c),x,y,0))});
  sitio('capsulas','Cápsulas',P*7,2.45,1.45,g=>{pon(g,cil(.28,.36,.2),mat(0x3b2a6e),0,.1,0);const k=pon(g,new T.OctahedronGeometry(.32),mat(0x8ecbff,{emissive:0x5a3fd0,transparent:true,opacity:.9}),0,.75,0);vivos.push(t=>{k.rotation.y=t;k.position.y=.75+Math.sin(t*1.5)*.1})});
  sitio('cupones','Cupones',P*8,2.5,1.05,g=>{pon(g,cubo(.55,.45,.55),mat(0x6ee7a8),0,.23,0);pon(g,cubo(.59,.47,.11),mat(0x7c4fd6),0,.23,0);pon(g,cubo(.11,.47,.59),mat(0x7c4fd6),0,.23,0);[-.1,.1].forEach(x=>pon(g,new T.TorusGeometry(.09,.035,6,12),mat(0x7c4fd6),x,.54,0))});
  sitio('museo','Museo',P*9,2.5,1.4,g=>{[-.4,0,.4].forEach(x=>pon(g,cil(.07,.07,.7),mat(0xe8e0ff),x,.4,0));pon(g,cubo(1.1,.1,.45),mat(0xcfc2f5),0,.05,0);const t=pon(g,cono(.72,.35,4),mat(0x8a6bd1),0,.93,0);t.rotation.y=Math.PI/4;t.scale.z=.45});
  // la luna lleva a los meses
  const gl=new T.Group();gl.position.set(0,3,0);pon(gl,bola(.42,14),mat(0xfff3c9,{emissive:0xffe9a8,emissiveIntensity:.6}));mundo.add(gl);gl.userData.ruta='meses';
  {const a=document.createElement('a');a.className='marcador';a.href='#meses';a.textContent='Nuestros meses';caja.append(a);a.addEventListener('click',e=>{e.preventDefault();ir(gl)});puertas.push({g:gl,a,alto:.62})}
  vivos.push(t=>gl.position.y=3+Math.sin(t*.8)*.12);
  let giro=.35,vel=0,arrastra=null,viaje=null,rid=0,movido=0,dist=12;
  function ir(g){if(viaje)return;viaje={g,t:0,desde:giro,hasta:giro+Math.atan2(Math.sin(-Math.atan2(g.position.x,g.position.z)-giro),Math.cos(-Math.atan2(g.position.x,g.position.z)-giro))};if(quieto)viaje.t=1}
  const el=ren.domElement,rayo=new T.Raycaster(),punto=new T.Vector2(),v=new T.Vector3();
  el.addEventListener('pointerdown',e=>{arrastra=e.clientX;movido=0;el.setPointerCapture(e.pointerId)});
  el.addEventListener('pointermove',e=>{if(arrastra===null)return;const d=e.clientX-arrastra;arrastra=e.clientX;movido+=Math.abs(d);vel=d*.007;giro+=vel});
  el.addEventListener('pointercancel',()=>arrastra=null);
  el.addEventListener('pointerup',e=>{arrastra=null;if(movido>8)return;const r=el.getBoundingClientRect();punto.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);rayo.setFromCamera(punto,cam);
    let o=rayo.intersectObjects(mundo.children,true)[0]?.object;while(o&&!o.userData.ruta)o=o.parent;if(o)ir(o)});
  function medir(){const w=caja.clientWidth,h=caja.clientHeight;if(!w)return;ren.setSize(w,h);cam.aspect=w/h;dist=cam.aspect<1?Math.min(18,11/Math.max(cam.aspect,.6)):12;cam.updateProjectionMatrix()}
  function cuadro(ms){
    if(!caja.isConnected){rid=0;return}
    rid=requestAnimationFrame(cuadro);const t=quieto?0:ms/1000;vivos.forEach(f=>f(t));
    if(viaje){viaje.t=Math.min(1,viaje.t+.028);const k=1-(1-viaje.t)**3;giro=viaje.desde+(viaje.hasta-viaje.desde)*k}
    else if(arrastra===null){vel*=.94;giro+=vel+(quieto||caja.querySelector('.marcador:hover,.marcador:focus')?0:.0016)}
    mundo.rotation.y=giro;const z=viaje?viaje.t**2:0;
    cam.position.set(0,dist*(.4-.18*z),dist*(1-.45*z));cam.lookAt(0,.6,z*2);
    ren.render(esc3,cam);
    const w=caja.clientWidth,h=caja.clientHeight;
    for(const{g,a,alto}of puertas){g.getWorldPosition(v);const frente=v.z;v.y+=alto;v.project(cam);const mitad=a.offsetWidth/2;
      a.style.left=Math.max(mitad+2,Math.min(w-mitad-2,(v.x+1)/2*w))+'px';a.style.top=(1-v.y)/2*h+'px';
      const cerca=g===gl||frente>1.1;a.style.opacity=cerca?1:0;a.style.pointerEvents=cerca?'auto':'none';a.style.zIndex=Math.round(frente*10)+40}
    if(viaje&&viaje.t>=1){const r=viaje.g.userData.ruta;viaje=null;location.hash=r}
  }
  // al llegar con teclado a un marcador, la isla gira hasta mostrarlo
  caja.addEventListener('focusin',e=>{const p=puertas.find(p=>p.a===e.target);if(p&&e.target.matches(':focus-visible'))giro=-Math.atan2(p.g.position.x,p.g.position.z)});
  addEventListener('resize',medir);
  return{montar(donde){donde.append(caja);viaje=null;medir();if(!rid)rid=requestAnimationFrame(cuadro)}};
})();
