export function fluidSimulation(canvas){
canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;
const low=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency||8)<=4;
const C={SIM:low?96:160,DYE:low?256:512,DD:.972,VD:.96,PD:.8,IT:low?12:20,CURL:42,RADIUS:.22,SHADING:true};
const params={alpha:true,depth:false,stencil:false,antialias:false,preserveDrawingBuffer:false};
let gl=canvas.getContext("webgl2",params);const gl2=!!gl;
if(!gl2)gl=canvas.getContext("webgl",params)||canvas.getContext("experimental-webgl",params);
let half,linear;
if(gl2){gl.getExtension("EXT_color_buffer_float");linear=gl.getExtension("OES_texture_float_linear")}else{half=gl.getExtension("OES_texture_half_float");linear=gl.getExtension("OES_texture_half_float_linear")}
gl.clearColor(0,0,0,1);
const TYPE=gl2?gl.HALF_FLOAT:half.HALF_FLOAT_OES;
function renderable(i,f){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);tex(gl.NEAREST);gl.texImage2D(gl.TEXTURE_2D,0,i,4,4,0,f,TYPE,null);const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE}
function tex(p){for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,p],[gl.TEXTURE_MAG_FILTER,p],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v)}
function format(i,f){if(renderable(i,f))return{i,f};if(i===gl.R16F)return format(gl.RG16F,gl.RG);if(i===gl.RG16F)return format(gl.RGBA16F,gl.RGBA);return null}
const RGBA=gl2?format(gl.RGBA16F,gl.RGBA):format(gl.RGBA,gl.RGBA),RG=gl2?format(gl.RG16F,gl.RG):RGBA,R=gl2?format(gl.R16F,gl.RED):RGBA;
if(/Mobi|Android/i.test(navigator.userAgent)||!linear)C.SHADING=false;

function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
const VS=shader(gl.VERTEX_SHADER,`precision highp float;attribute vec2 aPosition;varying vec2 vUv,vL,vR,vT,vB;uniform vec2 texelSize;
void main(){vUv=aPosition*.5+.5;vL=vUv-vec2(texelSize.x,0.);vR=vUv+vec2(texelSize.x,0.);vT=vUv+vec2(0.,texelSize.y);vB=vUv-vec2(0.,texelSize.y);gl_Position=vec4(aPosition,0.,1.);}`);
const HEAD="precision highp float;precision highp sampler2D;varying vec2 vUv,vL,vR,vT,vB;";
function program(body){const p=gl.createProgram();gl.attachShader(p,VS);gl.attachShader(p,shader(gl.FRAGMENT_SHADER,HEAD+body));gl.bindAttribLocation(p,0,"aPosition");gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw gl.getProgramInfoLog(p);
const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const name=gl.getActiveUniform(p,i).name;u[name]=gl.getUniformLocation(p,name)}return{u,bind:()=>gl.useProgram(p)}}
const clear=program("uniform sampler2D uTexture;uniform float value;void main(){gl_FragColor=value*texture2D(uTexture,vUv);}");
const solid=program("uniform vec4 color;void main(){gl_FragColor=color;}");
const flat=program("uniform sampler2D uTexture;void main(){vec3 C=texture2D(uTexture,vUv).rgb;gl_FragColor=vec4(C,max(C.r,max(C.g,C.b)));}");
const shaded=program(`uniform sampler2D uTexture;uniform vec2 texelSize;void main(){
float dx=length(texture2D(uTexture,vR).rgb)-length(texture2D(uTexture,vL).rgb);float dy=length(texture2D(uTexture,vT).rgb)-length(texture2D(uTexture,vB).rgb);
vec3 n=normalize(vec3(dx,dy,length(texelSize)));vec3 C=texture2D(uTexture,vUv).rgb*clamp(dot(n,vec3(0.,0.,1.))+.7,.7,1.);gl_FragColor=vec4(C,max(C.r,max(C.g,C.b)));}`);
const splatP=program("uniform sampler2D uTarget;uniform float aspectRatio,radius;uniform vec3 color;uniform vec2 point;void main(){vec2 p=vUv-point;p.x*=aspectRatio;gl_FragColor=vec4(texture2D(uTarget,vUv).xyz+exp(-dot(p,p)/radius)*color,1.);}");
const advect=program("uniform sampler2D uVelocity,uSource;uniform vec2 texelSize;uniform float dt,dissipation;"+(linear?
"void main(){vec2 c=vUv-dt*texture2D(uVelocity,vUv).xy*texelSize;gl_FragColor=dissipation*texture2D(uSource,c);gl_FragColor.a=1.;}":
`uniform vec2 dyeTexelSize;vec4 bilerp(sampler2D s,vec2 uv,vec2 t){vec2 st=uv/t-.5,i=floor(st),f=fract(st);return mix(mix(texture2D(s,(i+vec2(.5,.5))*t),texture2D(s,(i+vec2(1.5,.5))*t),f.x),mix(texture2D(s,(i+vec2(.5,1.5))*t),texture2D(s,(i+vec2(1.5,1.5))*t),f.x),f.y);}
void main(){vec2 c=vUv-dt*bilerp(uVelocity,vUv,texelSize).xy*texelSize;gl_FragColor=dissipation*bilerp(uSource,c,dyeTexelSize);gl_FragColor.a=1.;}`));
const diverge=program(`uniform sampler2D uVelocity;void main(){float L=texture2D(uVelocity,vL).x,R=texture2D(uVelocity,vR).x,T=texture2D(uVelocity,vT).y,B=texture2D(uVelocity,vB).y;vec2 C=texture2D(uVelocity,vUv).xy;
if(vL.x<0.){L=-C.x;}if(vR.x>1.){R=-C.x;}if(vT.y>1.){T=-C.y;}if(vB.y<0.){B=-C.y;}gl_FragColor=vec4(.5*(R-L+T-B),0.,0.,1.);}`);
const curlP=program("uniform sampler2D uVelocity;void main(){float v=texture2D(uVelocity,vR).y-texture2D(uVelocity,vL).y-texture2D(uVelocity,vT).x+texture2D(uVelocity,vB).x;gl_FragColor=vec4(.5*v,0.,0.,1.);}");
const vorticity=program(`uniform sampler2D uVelocity,uCurl;uniform float curl,dt;void main(){float L=texture2D(uCurl,vL).x,R=texture2D(uCurl,vR).x,T=texture2D(uCurl,vT).x,B=texture2D(uCurl,vB).x,C=texture2D(uCurl,vUv).x;
vec2 f=.5*vec2(abs(T)-abs(B),abs(R)-abs(L));f/=length(f)+.0001;f*=curl*C;f.y*=-1.;gl_FragColor=vec4(texture2D(uVelocity,vUv).xy+f*dt,0.,1.);}`);
const pressureP=program("uniform sampler2D uPressure,uDivergence;void main(){float s=texture2D(uPressure,vL).x+texture2D(uPressure,vR).x+texture2D(uPressure,vT).x+texture2D(uPressure,vB).x;gl_FragColor=vec4((s-texture2D(uDivergence,vUv).x)*.25,0.,0.,1.);}");
const gradient=program("uniform sampler2D uPressure,uVelocity;void main(){vec2 v=texture2D(uVelocity,vUv).xy-vec2(texture2D(uPressure,vR).x-texture2D(uPressure,vL).x,texture2D(uPressure,vT).x-texture2D(uPressure,vB).x);gl_FragColor=vec4(v,0.,1.);}");

gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),gl.STATIC_DRAW);
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array([0,1,2,0,2,3]),gl.STATIC_DRAW);
gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.enableVertexAttribArray(0);
const blit=d=>{gl.bindFramebuffer(gl.FRAMEBUFFER,d);gl.drawElements(gl.TRIANGLES,6,gl.UNSIGNED_SHORT,0)};

function fbo(w,h,f,p){gl.activeTexture(gl.TEXTURE0);const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);tex(p);gl.texImage2D(gl.TEXTURE_2D,0,f.i,w,h,0,f.f,TYPE,null);
const b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
return{t,b,attach(id){gl.activeTexture(gl.TEXTURE0+id);gl.bindTexture(gl.TEXTURE_2D,t);return id}}}
function double(w,h,f,p){let a=fbo(w,h,f,p),b=fbo(w,h,f,p);return{get read(){return a},set read(v){a=v},get write(){return b},set write(v){b=v},swap(){[a,b]=[b,a]}}}
function resize(d,w,h,f,p){const n=fbo(w,h,f,p);clear.bind();gl.uniform1i(clear.u.uTexture,d.read.attach(0));gl.uniform1f(clear.u.value,1);blit(n.b);drop(d.read);drop(d.write);d.read=n;d.write=fbo(w,h,f,p);return d}
function drop(x){gl.deleteTexture(x.t);gl.deleteFramebuffer(x.b)}
function size(res){const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;let a=W/H;if(a<1)a=1/a;const max=Math.round(res*a);return W>H?[max,res]:[res,max]}
let sw,sh,dw,dh,density,velocity,divergence,curl,pressure;
function init(){[sw,sh]=size(C.SIM);[dw,dh]=size(C.DYE);const f=linear?gl.LINEAR:gl.NEAREST;
density=density?resize(density,dw,dh,RGBA,f):double(dw,dh,RGBA,f);velocity=velocity?resize(velocity,sw,sh,RG,f):double(sw,sh,RG,f);
if(divergence)[divergence,curl,pressure.read,pressure.write].forEach(drop);
divergence=fbo(sw,sh,R,gl.NEAREST);curl=fbo(sw,sh,R,gl.NEAREST);pressure=double(sw,sh,R,gl.NEAREST)}

const PALETTE=[[75,46,131],[108,68,217],[150,113,246],[188,166,255],[221,208,255]];
function color(){const c=PALETTE[Math.floor(Math.random()*PALETTE.length)];return{r:c[0]/520,g:c[1]/520,b:c[2]/520}}
const scale=(c,k)=>({r:c.r*k,g:c.g*k,b:c.b*k});
function splat(x,y,dx,dy,c){gl.viewport(0,0,sw,sh);splatP.bind();const u=splatP.u;gl.uniform1i(u.uTarget,velocity.read.attach(0));gl.uniform1f(u.aspectRatio,canvas.width/canvas.height);gl.uniform2f(u.point,x/canvas.width,1-y/canvas.height);gl.uniform3f(u.color,dx,-dy,1);gl.uniform1f(u.radius,C.RADIUS/100);blit(velocity.write.b);velocity.swap();
gl.viewport(0,0,dw,dh);gl.uniform1i(u.uTarget,density.read.attach(0));gl.uniform3f(u.color,c.r,c.g,c.b);blit(density.write.b);density.swap()}
function burst(n){for(let i=0;i<n;i++)splat(canvas.width*Math.random(),canvas.height*Math.random(),1000*(Math.random()-.5),1000*(Math.random()-.5),scale(color(),7))}

function step(dt){gl.disable(gl.BLEND);gl.viewport(0,0,sw,sh);
const use=(p)=>{p.bind();gl.uniform2f(p.u.texelSize,1/sw,1/sh);return p.u};let u;
u=use(curlP);gl.uniform1i(u.uVelocity,velocity.read.attach(0));blit(curl.b);
u=use(vorticity);gl.uniform1i(u.uVelocity,velocity.read.attach(0));gl.uniform1i(u.uCurl,curl.attach(1));gl.uniform1f(u.curl,C.CURL);gl.uniform1f(u.dt,dt);blit(velocity.write.b);velocity.swap();
u=use(diverge);gl.uniform1i(u.uVelocity,velocity.read.attach(0));blit(divergence.b);
clear.bind();gl.uniform1i(clear.u.uTexture,pressure.read.attach(0));gl.uniform1f(clear.u.value,C.PD);blit(pressure.write.b);pressure.swap();
u=use(pressureP);gl.uniform1i(u.uDivergence,divergence.attach(0));for(let i=0;i<C.IT;i++){gl.uniform1i(u.uPressure,pressure.read.attach(1));blit(pressure.write.b);pressure.swap()}
u=use(gradient);gl.uniform1i(u.uPressure,pressure.read.attach(0));gl.uniform1i(u.uVelocity,velocity.read.attach(1));blit(velocity.write.b);velocity.swap();
u=use(advect);if(!linear)gl.uniform2f(u.dyeTexelSize,1/sw,1/sh);const v=velocity.read.attach(0);gl.uniform1i(u.uVelocity,v);gl.uniform1i(u.uSource,v);gl.uniform1f(u.dt,dt);gl.uniform1f(u.dissipation,C.VD);blit(velocity.write.b);velocity.swap();
gl.viewport(0,0,dw,dh);if(!linear)gl.uniform2f(u.dyeTexelSize,1/dw,1/dh);gl.uniform1i(u.uVelocity,velocity.read.attach(0));gl.uniform1i(u.uSource,density.read.attach(1));gl.uniform1f(u.dissipation,C.DD);blit(density.write.b);density.swap()}

function render(){const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight;gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enable(gl.BLEND);gl.viewport(0,0,W,H);
solid.bind();gl.uniform4f(solid.u.color,16/255,11/255,36/255,1);blit(null);
const p=C.SHADING?shaded:flat;p.bind();if(C.SHADING)gl.uniform2f(p.u.texelSize,1/W,1/H);gl.uniform1i(p.u.uTexture,density.read.attach(0));blit(null)}

const pointer=()=>({id:-1,x:0,y:0,dx:0,dy:0,moved:false,seen:false,color:{r:.1,g:0,b:1}});
const pointers=[pointer()],queue=[];
init();burst(low?10:18);for(let i=0;i<3;i++)queue.push(10+Math.floor(Math.random()*10));
let changed=Date.now(),angle=0,prev=null,ink=null,inkTime=0;const start=Date.now();
function orbit(){if(Date.now()-start<700)return;const base=Math.min(300,canvas.width*.35,canvas.height*.35),r=base*(.72+.28*Math.sin(angle*.37));angle+=.026;
const x=canvas.width/2+Math.cos(angle)*r,y=canvas.height/2+Math.sin(angle)*r;if(!prev){prev=[x,y];return}
if(!ink||Date.now()-inkTime>120){ink=scale(color(),1.1);inkTime=Date.now()}
const dx=(x-prev[0])*9,dy=(y-prev[1])*9;prev=[x,y];splat(x,y,dx,dy,ink)}
function update(){
if(canvas.width!==canvas.clientWidth||canvas.height!==canvas.clientHeight){canvas.width=canvas.clientWidth;canvas.height=canvas.clientHeight;init()}
orbit();if(queue.length)burst(queue.pop());
for(const p of pointers)if(p.moved){splat(p.x,p.y,p.dx,p.dy,p.color);p.moved=false}
if(changed+100<Date.now()){changed=Date.now();pointers.forEach(p=>p.color=color())}
step(.016);render();raf=requestAnimationFrame(update)}
let raf=0;update();
const ac=new AbortController(),on=(t,f)=>addEventListener(t,f,{passive:true,signal:ac.signal});

const pos=e=>{const r=canvas.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
function move(p,x,y,k){if(p.seen){p.dx=(x-p.x)*k;p.dy=(y-p.y)*k;p.moved=true}p.seen=true;p.x=x;p.y=y}
on("mousemove",e=>{const p=pointers[0];move(p,...pos(e),5);p.color=color()});
on("touchstart",e=>{[...e.targetTouches].forEach((t,i)=>{const p=pointers[i]||(pointers[i]=pointer());[p.x,p.y]=pos(t);p.seen=true;p.id=t.identifier;p.color=color()})});
on("touchmove",e=>{[...e.targetTouches].forEach((t,i)=>move(pointers[i]||(pointers[i]=pointer()),...pos(t),8))});
return{run(v){cancelAnimationFrame(raf);if(v)update()},destroy(){cancelAnimationFrame(raf);ac.abort();gl.getExtension("WEBGL_lose_context")?.loseContext()}}
}
