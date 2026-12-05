/* 密島 タイトル画面 */
(function(){
var CSS=[
'.tt{position:absolute;inset:0;overflow:hidden;background:#0b0a0a;z-index:6;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transition:opacity .6s;cursor:default}',
'.tt.out{opacity:0;pointer-events:none}',
'.tt-bk{position:absolute;left:-6%;top:-6%;width:112%;height:112%;object-fit:cover;filter:blur(18px) brightness(.42) saturate(.85)}',
'.tt-im{position:absolute;overflow:hidden}',
'.tt-im img,.tt-im canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}',
'.tt-im .gl{opacity:0;transition:opacity .6s}',
'.tt.on .tt-im .gl{opacity:1}',
'.tt-im .pt{pointer-events:none}',
'.tt-im img.bd,.tt-im img.tx{width:auto;height:auto;pointer-events:none}',
'.tt-im img.bd{transition:top .34s cubic-bezier(.3,.75,.25,1),opacity .8s}',
'.tt-im img.tx{transition:opacity .8s}',
'.tt.gate .tt-im img.bd,.tt.gate .tt-im img.tx{opacity:0}',
'.tt.gate .tt-mn{visibility:hidden}',
'.tt-im .gt{position:absolute;left:50%;top:71.5%;transform:translate(-50%,-50%);white-space:nowrap;padding-left:.32em;color:#f2ece1;font-family:"Shippori Mincho B1","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP",serif;letter-spacing:.32em;text-shadow:0 0 .6em rgba(0,0,0,.85),0 0 .2em rgba(0,0,0,.9);pointer-events:none;opacity:0;transition:opacity .6s}',
'.tt.gate .tt-im .gt{opacity:1}',
'.tt-im .gt span{display:inline-block;animation:ttgt 2.6s ease-in-out infinite}',
'@keyframes ttgt{0%,100%{opacity:.35}50%{opacity:1}}',
'@media (prefers-reduced-motion:reduce){.tt-im .gt span{animation:none}}',
'.tt .tt-gc{position:absolute;inset:0;z-index:3;cursor:pointer;outline:none}',
'.tt .tt-gc:focus-visible{box-shadow:inset 0 0 0 2px rgba(242,236,225,.5)}',
'@media (prefers-reduced-motion: reduce){.tt-im img.bd{transition:none}}',
'.tt .tt-mn .tt-hb{position:absolute;display:block;box-sizing:border-box;margin:0;padding:0;border:0;background:transparent;cursor:pointer;border-radius:999px;outline:none;-webkit-user-select:none;user-select:none}',
'.tt .tt-mn .tt-hb::after{content:"";position:absolute;left:6%;right:6%;top:6%;bottom:6%;border-radius:999px;background:radial-gradient(ellipse at 50% 50%,rgba(255,238,214,.26),rgba(255,238,214,0) 70%);opacity:0;transition:opacity .2s}',
'.tt .tt-mn .tt-hb:hover::after,.tt .tt-mn .tt-hb:focus-visible::after{opacity:1}',
'.tt .tt-mn .tt-hb:focus-visible{box-shadow:0 0 0 2px rgba(242,236,225,.65)}',
'.tt .tt-mn .tt-hb.pr::after{opacity:1;background:radial-gradient(ellipse at 50% 50%,rgba(255,238,214,.5),rgba(255,238,214,0) 72%)}',
'.tt-pn{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(8,6,6,.6);opacity:0;visibility:hidden;transition:opacity .3s,visibility 0s .3s}',
'.tt-pn.on{opacity:1;visibility:visible;transition:opacity .3s}',
'.tt-pn.dk{background:#070606}',
'.tt-bx{box-sizing:border-box;width:min(80%,18em);padding:.8em 1.1em .9em;font-size:.92em;background:#120e0d;border:1px solid rgba(200,160,110,.45);border-radius:6px;color:#f2ece1;font-family:"Shippori Mincho B1","Hiragino Mincho ProN","Yu Mincho","Noto Serif JP","Noto Serif CJK JP",serif;text-align:center;box-shadow:0 0 30px rgba(0,0,0,.6)}',
'.tt-pn.dk .tt-bx{background:transparent;border:0;box-shadow:none}',
'.tt-bx p{margin:0 0 .9em;font-size:1.05em;font-weight:500;letter-spacing:.28em}',
'.tt-rw{display:flex;align-items:center;justify-content:space-between;gap:.8em;margin:.55em 0;font-size:.92em;letter-spacing:.12em;text-align:left}',
'.tt-sg{display:flex;gap:.35em;flex:none}',
'.tt .tt-bx .tt-bt{display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;-webkit-user-select:none;user-select:none;outline:none;font-size:.88em;letter-spacing:.1em;color:#f2ece1;background:rgba(255,255,255,.06);border:1px solid rgba(242,236,225,.3);border-radius:999px;padding:.3em .95em;min-height:34px;cursor:pointer}',
'.tt .tt-bx .tt-bt[aria-pressed="true"]{background:#8a2f25;border-color:#8a2f25}',
'.tt .tt-bx .tt-bk2{margin-top:.9em}',
'.tt .tt-bx .tt-bt:focus-visible{box-shadow:0 0 0 2px rgba(242,236,225,.65)}',
'.tt img,.tt canvas{max-width:none;max-height:none}',
'.tt-mg p{margin:0;font-size:1em;font-weight:400;letter-spacing:.12em;line-height:1.6}'
].join('\n');
var CFG={hiru:{hz:.52,mode:0,glc:[1,1,1],birds:1},kiri:{hz:.523,mode:2,glc:[1,1,1],birds:1},kaji:{hz:.552,mode:1,glc:[1,.6,.28],birds:0}};
var IW=1498,IH=1050,SAFE=[.29,.02,.71,.87];
var MENU=[['start','はじめから',.6186],['load','つづきから',.686],['opt','設定',.7526],['quit','終了',.8192]];
var VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
var FS='#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n'+
'uniform sampler2D uP,uL,uM;uniform float uT,uMode,uHz;uniform vec2 uRes;uniform vec3 uGlc;varying vec2 v;'+
'float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}'+
'float n(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}'+
'vec3 mk(vec2 uv,float b){return texture2D(uM,vec2(uv.x,(clamp(uv.y,.003,.995)+b)/3.)).rgb;}'+
'vec3 flow(vec2 uv,vec2 dir,float sp,float off,float lo){float p0=fract(uT*sp+off),p1=fract(uT*sp+off+.5);vec2 s0=uv+dir*p0,s1=uv+dir*p1;s0.y=max(s0.y,lo);s1.y=max(s1.y,lo);return mix(texture2D(uP,s0).rgb,texture2D(uP,s1).rgb,abs(p0*2.-1.));}'+
'void main(){vec2 uv=v;float t=uT;vec3 m0=mk(uv,0.),m1=mk(uv,1.),m2=mk(uv,2.);vec3 base=texture2D(uP,uv).rgb;'+
'float dep=clamp((uv.y-uHz)/(1.-uHz),0.,1.);'+
'float sf=m0.r*(uMode==1.?(1.-m1.r*.85):1.);'+
'if(sf>.003){float L=2.+40.*pow(dep,1.25);vec3 sc=flow(uv,vec2(-.1,-1.)*L/uRes,.24,n(uv*vec2(5.,12.))*.9,uHz+.004);base=mix(base,sc,sf);}'+
'if(m1.g>.003){base=mix(base,flow(uv,vec2(-1.,.05)*24./uRes,.083,n(uv*3.)*.5,0.),m1.g);}'+
'if(uMode==1.){if(m2.g>.003){base=mix(base,flow(uv,vec2(.15,1.)*30./uRes,.15,n(uv*vec2(4.,7.))*.8,0.),m2.g);}'+
'float hz=n(vec2(uv.x*70.,uv.y*40.+t*4.));vec2 hd=m2.r*vec2((hz-.5)*4.,-2.-2.*sin(t*6.+uv.x*95.))/uRes;if(m2.r>.003)base=mix(base,texture2D(uP,uv+hd).rgb,m2.r);}'+
'float g=.6+.4*sin(t*.37-uv.x*1.6)*sin(t*.23+1.);float sw=.62*sin(t*1.2-uv.x*4.2+1.3)+.38*sin(t*2.1-uv.x*9.+uv.y*3.);'+
'vec2 dd=vec2(sw,-abs(sw)*.22)*17.*m0.g*g;dd+=vec2(sin(t*1.45+uv.x*13.+uv.y*9.),.55*sin(t*2.05+uv.x*22.))*8.*m0.b*(.45+.55*g);dd+=vec2(sin(t*1.9+uv.y*16.),0.)*6.*m1.b*(.5+.5*g);'+
'vec4 Ly=texture2D(uL,uv-dd/uRes);vec3 c=base*(1.-Ly.a)+Ly.rgb;float open=1.-Ly.a;'+
'float k=n(vec2(uv.x*820.,uv.y*2400.)+vec2(t*2.2,t*.8)),k2=n(vec2(uv.x*1300.,uv.y*3100.)-vec2(t*1.5,t*1.));float tw=smoothstep(.76,1.,k)*.9+smoothstep(.84,1.,k2)*.7;'+
'c+=m1.r*open*uGlc*(tw+.06*(.5+.5*sin(t*.9)));'+
'if(uMode==1.){float fk=n(vec2(uv.x*24.,uv.y*11.-t*2.8))*.7+n(vec2(uv.x*60.,uv.y*30.-t*4.6))*.3;c*=1.+m2.r*open*(fk-.42)*.9;c+=m2.r*open*vec3(.3,.1,0.)*(.5+.5*sin(t*7.3+uv.x*31.));float rf=n(vec2(uv.x*40.,uv.y*6.+t*1.7));c*=1.+m1.r*open*(rf-.45)*.7;}'+
'if(uMode==2.){float f=n(vec2(uv.x*3.-t*.04,uv.y*9.))*.6+n(vec2(uv.x*7.-t*.07,uv.y*20.+t*.03))*.4;c=mix(c,vec3(.87,.9,.95),m2.b*open*smoothstep(.22,.85,f)*.6);}'+
'gl_FragColor=vec4(c,1.);}';

window.MZTitle=function(host,o){
o=o||{};
if(!document.getElementById('ttcss')){var st=document.createElement('style');st.id='ttcss';st.textContent=CSS;document.head.appendChild(st)}
var v=CFG[o.v]?o.v:'kiri',C=CFG[v],F=o.f||[];
var RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var DPR=Math.min(2,window.devicePixelRatio||1);
host.className='tt';host.setAttribute('role','group');host.setAttribute('aria-label','密島 タイトル画面');
host.innerHTML='<img class="tt-bk" alt="">'+
'<div class="tt-im"><img class="p" alt=""><img class="l" alt=""><canvas class="gl" aria-hidden="true"></canvas><img class="bd" alt=""><img class="tx" alt=""><canvas class="pt" aria-hidden="true"></canvas><div class="gt" aria-hidden="true"><span>画面をタップしてください</span></div></div>'+
'<div class="tt-mn">'+MENU.map(function(m){return '<div class="tt-hb" role="button" tabindex="0" data-t="'+m[0]+'" aria-label="'+m[1]+'"></div>'}).join('')+'</div><div class="tt-gc" role="button" tabindex="0" aria-label="画面をタップしてはじめる"></div>'+
'<div class="tt-pn" data-pn="opt" role="dialog" aria-label="設定"><div class="tt-bx"><p>設定</p>'+
'<div class="tt-rw"><span>BGM</span><span class="tt-sg"><div class="tt-bt" role="button" tabindex="0" data-bg="1">オン</div><div class="tt-bt" role="button" tabindex="0" data-bg="0">オフ</div></span></div><div class="tt-rw"><span>効果音</span><span class="tt-sg"><div class="tt-bt" role="button" tabindex="0" data-se="1">オン</div><div class="tt-bt" role="button" tabindex="0" data-se="0">オフ</div></span></div>'+
'<div class="tt-rw"><span>画面の向き</span><span class="tt-sg"><div class="tt-bt" role="button" tabindex="0" data-yk="0">縦</div><div class="tt-bt" role="button" tabindex="0" data-yk="1">横</div></span></div>'+
'<div class="tt-bt tt-bk2" role="button" tabindex="0" data-x="1">もどる</div></div></div>'+
'<div class="tt-pn dk" data-pn="quit" role="dialog" aria-label="終了"><div class="tt-bx"><p>お疲れさまでした</p><div class="tt-bt" role="button" tabindex="0" data-x="1">タイトルにもどる</div></div></div>'+
'<div class="tt-pn" data-pn="msg" role="status" aria-live="polite"><div class="tt-bx tt-mg"><p></p></div></div>';
var Q=function(s){return host.querySelector(s)};
var BK=Q('.tt-bk'),BOX=Q('.tt-im'),IP=Q('.tt-im .p'),IL=Q('.tt-im .l'),GC=Q('.tt-im .gl'),PC=Q('.tt-im .pt'),BD=Q('.tt-im .bd'),TT=Q('.tt-im .tx'),GT=Q('.tt-im .gt');
var MT=o.mt||{t:[0,0,0,0],b:[0,0,0,0]},SEL=0;
function pc(el,b,dy){el.style.left=(b[0]*100)+'%';el.style.top=((b[1]+(dy||0))*100)+'%';el.style.width=((b[2]-b[0])*100)+'%';el.style.height=((b[3]-b[1])*100)+'%'}
pc(TT,MT.t);pc(BD,MT.b);if(F[3])TT.src=F[3];if(F[4])BD.src=F[4];
function sel(k){if(k===SEL)return;SEL=k;pc(BD,MT.b,MENU[k][2]-MENU[0][2])}
var BTN=[].slice.call(host.querySelectorAll('.tt-mn .tt-hb'));
var WEB=/^https?:$/.test(location.protocol);if(WEB){IP.crossOrigin='anonymous';IL.crossOrigin='anonymous'}
BK.src=F[0]||'';IP.src=F[0]||'';IL.src=F[1]||'';
var W=1,H=1,live=1,vis=1,raf=0,gl=null,U={},ready=0,TX=[null,null,null],t0=performance.now(),last=t0,msT=0,busy=0;
var px=PC.getContext('2d'),P=[],E=[],B=[];
function rnd(){return Math.random()}
function gust(t,x){return .6+.4*Math.sin(t*.37-x*1.6)*Math.sin(t*.23+1)}
/* ---- fit the picture: as large as the frame allows, the logo and the menu always visible ---- */
function fit(){var fw=host.clientWidth||1,fh=host.clientHeight||1;
var sc=Math.max(fw/IW,fh/IH),ss=Math.min(fw/(IW*(SAFE[2]-SAFE[0])),fh/(IH*(SAFE[3]-SAFE[1]))),s=Math.min(sc,ss);
var iw=IW*s,ih=IH*s,cx=(SAFE[0]+SAFE[2])/2,cy=(SAFE[1]+SAFE[3])/2;
var x=fw/2-cx*iw,y=fh/2-cy*ih;
x=iw>=fw?Math.min(0,Math.max(fw-iw,x)):(fw-iw)/2;y=ih>=fh?Math.min(0,Math.max(fh-ih,y)):(fh-ih)/2;
BOX.style.left=x+'px';BOX.style.top=y+'px';BOX.style.width=iw+'px';BOX.style.height=ih+'px';
var k=Math.min(DPR,Math.sqrt(1.8e6/Math.max(1,iw*ih)));W=Math.max(1,Math.round(iw*k));H=Math.max(1,Math.round(ih*k));
if(GC.width!==W||GC.height!==H){GC.width=W;GC.height=H}if(PC.width!==W||PC.height!==H){PC.width=W;PC.height=H}
GT.style.fontSize=Math.max(11,Math.round(ih*.034))+'px';
MENU.forEach(function(m,i){var b=BTN[i],bh=ih*.062,bw=iw*.3;b.style.left=(x+iw*.5-bw/2)+'px';b.style.top=(y+ih*m[2]-bh/2)+'px';b.style.width=bw+'px';b.style.height=bh+'px'});
fill();if(RM||!raf)once()}
/* ---- WebGL ---- */
function sh(tp,src){var s=gl.createShader(tp);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error('sh');return s}
function up(i,img,pre,data){if(!TX[i])TX[i]=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,TX[i]);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,data?gl.NONE:gl.BROWSER_DEFAULT_WEBGL);
[gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T].forEach(function(w){gl.texParameteri(gl.TEXTURE_2D,w,gl.CLAMP_TO_EDGE)});
gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
var f=pre?gl.RGBA:gl.RGB;gl.texImage2D(gl.TEXTURE_2D,0,f,f,gl.UNSIGNED_BYTE,img)}
function initGL(im){try{gl=GC.getContext('webgl',{alpha:false,antialias:false});if(!gl)return 0;
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return 0;gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
var a=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
gl.uniform1i(gl.getUniformLocation(pr,'uP'),0);gl.uniform1i(gl.getUniformLocation(pr,'uL'),1);gl.uniform1i(gl.getUniformLocation(pr,'uM'),2);
['uT','uMode','uHz','uRes','uGlc'].forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
up(0,im[0],false,false);up(1,im[1],true,false);up(2,im[2],false,true);
gl.uniform2f(U.uRes,IW,IH);gl.uniform1f(U.uMode,C.mode);gl.uniform1f(U.uHz,C.hz);gl.uniform3fv(U.uGlc,C.glc);
GC.addEventListener('webglcontextlost',function(e){e.preventDefault();ready=0;host.classList.remove('on')});
return 1}catch(x){return 0}}
function draw(t){if(!ready)return;gl.viewport(0,0,GC.width,GC.height);gl.uniform1f(U.uT,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
/* ---- petals, embers, birds ---- */
function petal(init){var fromL=rnd()<.5,s=.8+rnd()*.9;
return{x:init?rnd():fromL?-.03:rnd()*.45+(rnd()<.4?.55:0),y:init?.12+rnd()*.85:fromL?.15+rnd()*.75:.7+rnd()*.28,vx:.035+rnd()*.04,vy:fromL?(rnd()-.5)*.012:-(.015+rnd()*.025),r:rnd()*6.28,vr:(rnd()-.5)*3,f:rnd()*6.28,vf:2+rnd()*3,s:s,ph:rnd()*6.28,c:rnd()<.35?'#e3493b':'#c42a22',a:0}}
function ember(init){var L=rnd()<.62,x=L?.04+rnd()*.36:.74+rnd()*.2,y=L?.44+rnd()*.1:.5+rnd()*.05;
return{x:x,y:init?y-rnd()*.4:y,vx:(rnd()-.3)*.014,vy:-(.035+rnd()*.06),r:.7+rnd()*1.8,l:0,L:2.5+rnd()*4,ph:rnd()*6.28}}
function bird(init){var right=rnd()<.75,dir=rnd()<.5?-1:1,x0=right?(dir<0?1.04:.6):(dir<0?.42:.12),y=right?.08+rnd()*.3:.3+rnd()*.12;
return{x:init?(right?.62+rnd()*.38:.14+rnd()*.26):x0,y:y,dir:dir,lo:right?.6:.1,hi:right?1.05:.44,v:.008+rnd()*.01,s:(right?.8:.45)+rnd()*.5,fp:rnd()*6.28,fs:7+rnd()*3,gl:rnd()*6.28,a:init?1:0}}
function fill(){var small=BOX.clientWidth<560,fire=C.mode===1,np=fire?(small?8:12):(small?20:32),ne=fire?(small?34:60):0,nb=C.birds?(small?3:5):0;
P=P.slice(0,np);while(P.length<np)P.push(petal(1));E=E.slice(0,ne);while(E.length<ne)E.push(ember(1));B=B.slice(0,nb);while(B.length<nb)B.push(bird(1))}
function parts(dt,t){px.clearRect(0,0,W,H);var k=W/IW,Lp=13*k,i,b,q,e;
for(i=0;i<B.length;i++){b=B[i];b.a=Math.min(1,b.a+dt*.6);b.x+=b.dir*b.v*dt;b.y+=Math.sin(t*.4+b.gl)*.002*dt;if(b.x<b.lo-.02||b.x>b.hi){B[i]=bird(0);continue}
var glide=Math.sin(t*.5+b.gl)>.35,fl=glide?.25:Math.sin(t*b.fs+b.fp),sp=9*b.s*k,fade=Math.min(b.a,Math.min(1,(b.x-b.lo)/.05),Math.min(1,(b.hi-b.x)/.05));
px.save();px.translate(b.x*W,b.y*H);px.scale(b.dir,1);px.globalAlpha=.75*Math.max(0,fade);px.strokeStyle=C.mode===2?'#3d4a5c':'#36404e';px.lineWidth=Math.max(1,1.3*b.s*k);px.lineCap='round';
px.beginPath();px.moveTo(-sp,-fl*sp*.45);px.quadraticCurveTo(-sp*.45,-sp*.35-fl*sp*.25,0,0);px.quadraticCurveTo(sp*.45,-sp*.35-fl*sp*.25,sp,-fl*sp*.45);px.stroke();px.restore()}
for(i=0;i<P.length;i++){q=P[i];q.a=Math.min(1,q.a+dt*1.5);var G=gust(t,q.x);q.x+=(q.vx*(.5+1.1*G)+.014*Math.sin(t*.8+q.ph))*dt;q.y+=(q.vy+.014*Math.sin(t*1.1+q.ph*2))*dt;q.r+=q.vr*dt*(.6+.7*G);q.f+=q.vf*dt;
if(q.x>1.04||q.y<-.05||q.y>1.05){P[i]=petal(0);continue}
var sx=Math.cos(q.f),len=Lp*q.s;px.save();px.translate(q.x*W,q.y*H);px.rotate(q.r);px.scale(Math.max(.15,Math.abs(sx)),1);px.globalAlpha=q.a*.95;
px.beginPath();px.moveTo(-len,0);px.quadraticCurveTo(-len*.2,-len*.42,len,-len*.08);px.quadraticCurveTo(-len*.1,len*.12,-len,0);px.fillStyle=sx>0?q.c:'#8f1c17';px.fill();px.restore()}
if(E.length){px.save();px.globalCompositeOperation='lighter';
for(i=0;i<E.length;i++){e=E[i];e.l+=dt;e.x+=(e.vx+.02*gust(t,e.x)+.008*Math.sin(t*1.7+e.ph))*dt;e.y+=e.vy*dt;if(e.l>e.L||e.y<.02){E[i]=ember(0);continue}
var f=Math.min(1,e.l/.4,(e.L-e.l)/1.2)*(.6+.4*Math.sin(t*9+e.ph*3)),cx=e.x*W,cy=e.y*H,R=Math.max(1.5,e.r*2.6*k*3);
var gr=px.createRadialGradient(cx,cy,0,cx,cy,R);gr.addColorStop(0,'rgba(255,220,150,'+(.95*f)+')');gr.addColorStop(.3,'rgba(255,130,40,'+(.6*f)+')');gr.addColorStop(1,'rgba(255,60,0,0)');
px.fillStyle=gr;px.beginPath();px.arc(cx,cy,R,0,6.2832);px.fill()}px.restore()}}
function once(){draw(0);parts(0,0)}
function frame(now){raf=0;if(!live)return;if(vis&&!quitOn){var dt=Math.min(.05,(now-last)/1000),t=(now-t0)/1000;draw(t);parts(dt,t)}last=now;raf=requestAnimationFrame(frame)}
function go(){if(!RM&&!raf&&live)raf=requestAnimationFrame(frame)}
/* ---- load the three layers, then switch on the moving picture ---- */
function ld(src){return new Promise(function(ok,ng){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){ok(i)};i.onerror=ng;i.src=src})}
if(WEB)Promise.all([ld(F[0]),ld(F[1]),ld(F[2])]).then(function(im){if(!live)return;if(RM)return;if(initGL(im)){ready=1;host.classList.add('on');fit();go()}}).catch(function(){});
fit();if(!RM)go();
/* ---- menu ---- */
var quitOn=0,AU=o.au||{};
if(AU.prep)AU.prep();
if(AU.bgm&&AU.bgm())host.classList.add('gate');else{var g0=Q('.tt-gc');if(g0)g0.parentNode.removeChild(g0)}
function open(){if(!host.classList.contains('gate'))return;host.classList.remove('gate');var g=Q('.tt-gc');if(g)g.parentNode.removeChild(g);if(AU.play)AU.play()}
function msg(t){Q('.tt-pn[data-pn="msg"] p').textContent=t;pn('msg',1);clearTimeout(msT);msT=setTimeout(function(){pn('msg',0)},2600)}
function pn(name,on){var p=Q('.tt-pn[data-pn="'+name+'"]');if(p)p.classList.toggle('on',!!on);if(name==='quit')quitOn=on?1:0;if(on){paintOpt();var f=p&&p.querySelector('.tt-bt');if(f)setTimeout(function(){f.focus({preventScroll:true})},30)}}
function paintOpt(){var se=o.se?!!o.se():true,yk=o.yk?!!o.yk():false,bg=AU.bgm?!!AU.bgm():false;
[].forEach.call(host.querySelectorAll('[data-bg]'),function(b){b.setAttribute('aria-pressed',String((b.dataset.bg==='1')===bg))});
[].forEach.call(host.querySelectorAll('[data-se]'),function(b){b.setAttribute('aria-pressed',String((b.dataset.se==='1')===se))});
[].forEach.call(host.querySelectorAll('[data-yk]'),function(b){b.setAttribute('aria-pressed',String((b.dataset.yk==='1')===yk))})}
function press(b){b.classList.add('pr');setTimeout(function(){b.classList.remove('pr')},260)}
BTN.forEach(function(b,k){b.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')sel(k)});b.addEventListener('focus',function(){sel(k)})});
function act(t){if(t==='start'){busy=1;if(AU.sfx)AU.sfx('y');if(AU.stop)AU.stop(3);setTimeout(function(){if(o.onStart)o.onStart()},500);return}
if(t==='load'){if(AU.sfx)AU.sfx('y');if(AU.stop)AU.stop(3);if(o.onLoad)o.onLoad();msg('「ロード」を送りました');return}
if(t==='opt'){pn('opt',1);return}
if(t==='quit'){if(AU.stop)AU.stop(1.5);pn('quit',1);return}}
host.addEventListener('click',function(e){e.stopPropagation();if(e.target.closest('.tt-gc')){open();return}if(e.target.closest('.tt-pn[data-pn="msg"]')){clearTimeout(msT);pn('msg',0);return}var b=e.target.closest('.tt-hb,.tt-bt');if(!b||busy)return;var d=b.dataset;
if(d.t){var k=BTN.indexOf(b),moved=k!==SEL;sel(k);press(b);if(moved&&!RM){busy=1;setTimeout(function(){busy=0;act(d.t)},300)}else act(d.t);return}
if(d.x){var wq=quitOn;pn('opt',0);pn('quit',0);if(wq&&AU.play)AU.play();var m=BTN[SEL];if(m)m.focus({preventScroll:true});return}
if(d.bg!==undefined){if(AU.setBgm)AU.setBgm(d.bg==='1');paintOpt();return}
if(d.se!==undefined){if(o.setSe)o.setSe(d.se==='1');paintOpt();return}
if(d.yk!==undefined){if(o.setYk)o.setYk(d.yk==='1');paintOpt();return}});
host.addEventListener('keydown',function(e){if(e.key==='Escape'){pn('opt',0);pn('quit',0);pn('msg',0);return}var t=e.target;if((e.key==='Enter'||e.key===' '||e.key==='Spacebar')&&t&&t.matches&&t.matches('.tt-hb,.tt-bt,.tt-gc')){e.preventDefault();t.click()}});
var io=null;if('IntersectionObserver' in window){io=new IntersectionObserver(function(en){vis=en[0].isIntersecting&&!document.hidden;last=performance.now();if(AU.vis)AU.vis(vis)});io.observe(host)}
var vh=function(){vis=!document.hidden;last=performance.now();if(AU.vis)AU.vis(vis)};document.addEventListener('visibilitychange',vh);
var rz=function(){fit()};window.addEventListener('resize',rz);
return{refit:fit,stop:function(){live=0;if(AU.stop)AU.stop(.8);if(raf)cancelAnimationFrame(raf);raf=0;if(io)io.disconnect();document.removeEventListener('visibilitychange',vh);window.removeEventListener('resize',rz);
try{if(gl){var x=gl.getExtension('WEBGL_lose_context');if(x)x.loseContext()}}catch(z){}gl=null}};
};
})();
