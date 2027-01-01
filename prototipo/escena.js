// Fondo vivo: aurora boreal, estrellas y montañas (WebGL) más nieve con profundidad
const quieto=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cielo={tono:0};
(()=>{
  const c=document.getElementById('cielo'),gl=c.getContext('webgl');
  if(!gl){c.style.background='linear-gradient(#070b1c,#2a1f5c 45%,#0f5a4a 65%,#070b1c)';return}
  const fs=`precision mediump float;uniform vec2 r;uniform float t,m;
  float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
  float fb(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p*=2.03;a*=.5;}return v;}
  void main(){vec2 u=gl_FragCoord.xy/r;float x=u.x*r.x/r.y;
    vec3 col=mix(vec3(.05,.07,.19),vec3(.015,.02,.07),u.y);
    vec2 g=floor(gl_FragCoord.xy/2.);float s=h(g);col+=step(.996,s)*(.4+.6*sin(t*2.+s*900.))*.8;
    for(int i=0;i<3;i++){float k=float(i);
      float y=.52+k*.11+.14*(fb(vec2(x*1.3+k*4.+t*.04,t*.03))-.5)+.05*sin(x*3.+t*.25+k*2.);
      float d=u.y-y;float cortina=exp(-max(d,0.)*(7.+k*2.))*smoothstep(-.06,.01,d);
      float rayos=.35+.9*fb(vec2(x*14.+fb(vec2(x*3.,t*.1))*3.+k*9.,t*.12));
      vec3 verde=vec3(.2,.95,.6),morado=vec3(.62,.35,1.),rosa=vec3(.95,.45,.85),azul=vec3(.3,.7,1.);
      vec3 a=m<.5?verde:m<1.5?rosa:m<2.5?azul:morado;
      col+=mix(a,morado,smoothstep(0.,.2,d+k*.03))*cortina*rayos*(.6-k*.1);}
    float m1=.2+.17*fb(vec2(x*2.2+3.,1.));if(u.y<m1)col=mix(vec3(.09,.09,.22),vec3(.55,.6,.85),smoothstep(m1-.035,m1,u.y)*.6);
    float m2=.09+.13*fb(vec2(x*3.4+11.,2.));if(u.y<m2)col=mix(vec3(.03,.04,.11),vec3(.35,.45,.7),smoothstep(m2-.018,m2,u.y)*.55);
    gl_FragColor=vec4(col,1.);}`;
  const pr=gl.createProgram();
  for(const[tipo,src]of[[gl.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}'],[gl.FRAGMENT_SHADER,fs]]){const sh=gl.createShader(tipo);gl.shaderSource(sh,src);gl.compileShader(sh);gl.attachShader(pr,sh)}
  gl.linkProgram(pr);gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(pr,k),r=U('r'),t=U('t'),m=U('m');
  const medir=()=>{c.width=innerWidth*.6;c.height=innerHeight*.6;gl.viewport(0,0,c.width,c.height)};
  let antes=0;
  const pintaCielo=ms=>{if(!quieto)requestAnimationFrame(pintaCielo);if(ms-antes<33&&ms)return;antes=ms;gl.uniform2f(r,c.width,c.height);gl.uniform1f(t,ms/1000+20);gl.uniform1f(m,cielo.tono);gl.drawArrays(gl.TRIANGLES,0,3)};
  addEventListener('resize',()=>{medir();if(quieto)pintaCielo(0)});medir();pintaCielo(0);
})();
(()=>{
  const c=document.getElementById('nieve'),x=c.getContext('2d');let copos=[],viento=0,estela=null;
  const medir=()=>{c.width=innerWidth;c.height=innerHeight;copos=Array.from({length:Math.min(170,innerWidth/4)},()=>({x:Math.random()*c.width,y:Math.random()*c.height,z:Math.random(),f:Math.random()*7}))};
  function nevar(ms){x.clearRect(0,0,c.width,c.height);viento*=.97;
    for(const k of copos){k.y+=.25+k.z*1.1;k.x+=Math.sin(ms/900+k.f)*.35+viento*k.z;if(k.y>c.height){k.y=-5;k.x=Math.random()*c.width}k.x=(k.x+c.width)%c.width;
      x.globalAlpha=.25+k.z*.55;x.fillStyle='#eef3ff';x.beginPath();x.arc(k.x,k.y,.7+k.z*k.z*2.6,0,7);x.fill()}
    // estrella fugaz
    if(!estela&&Math.random()<.003)estela={x:Math.random()*c.width*.6,y:Math.random()*c.height*.25,v:1};
    if(estela){const e=estela;const g=x.createLinearGradient(e.x,e.y,e.x-90,e.y-40);g.addColorStop(0,'#fff');g.addColorStop(1,'#fff0');x.globalAlpha=e.v;x.strokeStyle=g;x.lineWidth=2;x.beginPath();x.moveTo(e.x,e.y);x.lineTo(e.x-90,e.y-40);x.stroke();e.x+=11;e.y+=5;e.v-=.018;if(e.v<=0)estela=null}
    if(!quieto)requestAnimationFrame(nevar)}
  let px=null;addEventListener('pointermove',e=>{if(px!==null)viento=Math.max(-4,Math.min(4,viento+(e.clientX-px)*.02));px=e.clientX},{passive:true});
  addEventListener('resize',()=>{medir();if(quieto)nevar(0)});medir();nevar(0);
})();
