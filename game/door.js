/* 御津島 章の扉とエンドの扉 */
(function(){
var CSS=".dz{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at 50% 50%,#15110f 0%,#070606 75%);cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;transition:opacity .6s}\n.dz.out{opacity:0;pointer-events:none}\n.dz-b{position:relative;flex:none;overflow:hidden;background:#0b0a0a;--s:1;box-shadow:0 0 40px 18px #070606}\n.dz-b canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block}\n.dz-no,.dz-tl{position:absolute;writing-mode:vertical-rl;white-space:nowrap;line-height:1;color:#f2ece1}\n.dz-no{right:calc(var(--s)*9px);top:calc(var(--s)*21px);font-family:'Shippori Mincho B1',serif;font-weight:500;font-size:calc(var(--s)*11.5px);letter-spacing:.5em;opacity:0;text-shadow:0 0 6px rgba(0,0,0,.9)}\n.dz-tl{right:calc(var(--s)*30px);top:calc(var(--s)*20px);font-family:'Zen Antique','Shippori Mincho B1',serif;letter-spacing:.2em;text-shadow:0 0 14px rgba(0,0,0,.85),0 0 3px rgba(0,0,0,.9)}\n.dz-tl span{display:inline-block;opacity:0}\n.dz-tl.go span{animation:dzink 1.3s cubic-bezier(.2,.7,.2,1) forwards}\n.dz-ln{position:absolute;width:calc(var(--s)*1px);background:linear-gradient(#c8412f,rgba(200,65,47,0));transform:scaleY(0);transform-origin:top}\n.dz-ln.go{animation:dzln 1.6s cubic-bezier(.4,0,.2,1) .5s forwards}\n.dz-no.go{animation:dzfd 1s ease .6s forwards}\n.dz-sl{position:absolute;width:calc(var(--s)*30px);height:calc(var(--s)*30px);box-sizing:border-box;border:calc(var(--s)*1.8px) solid #d3412e;border-radius:calc(var(--s)*3px);color:#d3412e;font-family:'Zen Antique',serif;font-size:calc(var(--s)*17px);line-height:calc(var(--s)*26.4px);text-align:center;opacity:0;background:rgba(211,65,46,.08)}\n.dz-sl.go{animation:dzst .45s cubic-bezier(.3,1.5,.5,1) forwards}\n.dz-sb{position:absolute;left:calc(var(--s)*12px);bottom:calc(var(--s)*11px);font-family:'Shippori Mincho B1',serif;font-weight:500;font-size:calc(var(--s)*11.5px);letter-spacing:.24em;color:rgba(242,236,225,.88);text-shadow:0 0 6px rgba(0,0,0,.95);white-space:nowrap}\n.dz-sd{position:absolute;right:calc(var(--s)*9px);bottom:calc(var(--s)*9px);width:calc(var(--s)*30px);height:calc(var(--s)*30px);min-width:0;min-height:0;padding:0;margin:0;border-radius:50%;border:1px solid rgba(242,236,225,.35);background:rgba(10,8,8,.45);display:flex;align-items:center;justify-content:center;cursor:pointer;opacity:.85}\n.dz-sd svg{width:60%;height:60%;fill:none;stroke:#f2ece1;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}\n.dz-tp{position:absolute;left:10px;top:8px;font-size:11px;color:rgba(242,236,225,.55);letter-spacing:.1em;opacity:0;animation:dzfd 1s ease 3.2s forwards;pointer-events:none;font-family:var(--font-sans,sans-serif)}\n@keyframes dzink{0%{opacity:0;filter:blur(8px);transform:scale(1.4)}50%{opacity:1}100%{opacity:1;filter:blur(0);transform:none}}\n@keyframes dzfd{to{opacity:.9}}\n@keyframes dzln{to{transform:scaleY(1)}}\n@keyframes dzst{0%{opacity:0;transform:scale(1.8) rotate(-14deg)}100%{opacity:.92;transform:scale(1) rotate(-5deg)}}\n@media (prefers-reduced-motion:reduce){.dz *{animation-duration:.01s!important;animation-delay:0s!important}}",HTML="<div class=\"dz-b\"><canvas></canvas><div class=\"dz-ln\"></div><div class=\"dz-no\"></div><div class=\"dz-tl\"></div><div class=\"dz-sl\"></div><div class=\"dz-sb\"></div><button type=\"button\" class=\"dz-sd\" aria-label=\"音を出す\" aria-pressed=\"false\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M4 9.5h3.5L12 6v12l-4.5-3.5H4z\"/><path class=\"dz-sw\" d=\"M16 9.5l5 5M21 9.5l-5 5\"/></svg></button></div><div class=\"dz-tp\">タップで進む</div>";
window.MZDoor=function(host,DOOR,o){o=o||{};if(!document.getElementById('dzcss')){var st=document.createElement('style');st.id='dzcss';st.textContent=CSS;document.head.appendChild(st)}
var root=document.createElement('div');root.className='dz';root.setAttribute('role','img');root.innerHTML=HTML;host.appendChild(root);

var SC={};
var LT=['謹啓　残暑の候','先代当主　御津正忠儀','去る七月に永眠いたしました','来る九月三日　島の本邸にて','本葬を相営みますので','天塚家の皆様には','是非とも御参列を賜りたく','謹んで御案内申し上げます','昭和三十二年八月','御津家'];
SC.tx=LT.join('');
SC.jo=function(){
var wood=px(170,150,function(i,j,p,k){var g=fb(i*.011+fb(i*.02,j*.03,2)*1.5,j*.2,4);g*=g;var n=rnd()*.07;p[k]=24+50*g+30*n;p[k+1]=15+31*g+18*n;p[k+2]=9+16*g+9*n;p[k+3]=255});
var Q=2,M=16,PW=168,PH=206,pa=mk((PW+2*M)*Q,(PH+2*M)*Q),x=pa.getContext('2d'),g;x.scale(Q,Q);
x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=12*Q;x.shadowOffsetX=3*Q;x.shadowOffsetY=6*Q;x.fillStyle='#e6dcc6';x.fillRect(M,M,PW,PH);x.shadowColor='rgba(0,0,0,0)';
x.drawImage(px(PW*Q,PH*Q,function(i,j,p,k){var v=fb(i*.03,j*.03,3),a=cl(Math.min(i,j,PW*Q-1-i,PH*Q-1-j)/(16*Q),0,1),f=(.92+.09*v)*(.88+.12*a);if(rnd()<.004)f*=.9;p[k]=236*f;p[k+1]=226*f;p[k+2]=204*f*(.95+.05*a);p[k+3]=255}),M,M,PW,PH);
x.strokeStyle='rgba(176,68,48,.34)';x.lineWidth=.6;x.beginPath();for(var a=0;a<=10;a++){x.moveTo(M+155-14*a,M+13);x.lineTo(M+155-14*a,M+PH-13)}x.moveTo(M+15,M+13);x.lineTo(M+155,M+13);x.moveTo(M+15,M+PH-13);x.lineTo(M+155,M+PH-13);x.stroke();
[PH/3,PH*2/3].forEach(function(Y){x.fillStyle='rgba(70,45,20,.08)';x.fillRect(M,M+Y,PW,.8);x.fillStyle='rgba(255,255,255,.25)';x.fillRect(M,M+Y+.8,PW,.7)});
var EW=56,EH=140,EA=2.36,FH=30,en=mk((EW+2*M)*Q,(EH+2*M)*Q);x=en.getContext('2d');x.scale(Q,Q);
x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=10*Q;x.shadowOffsetX=(3*Math.cos(EA)+5*Math.sin(EA))*Q;x.shadowOffsetY=(5*Math.cos(EA)-3*Math.sin(EA))*Q;x.fillStyle='#7e141a';x.fillRect(M,M,EW,EH);x.shadowColor='rgba(0,0,0,0)';
x.drawImage(px(EW,EH,function(i,j,p,k){var v=fb(i*.09,j*.09,3)*.7+rnd()*.3;p[k]=126+46*v;p[k+1]=17+13*v;p[k+2]=23+13*v;p[k+3]=255}),M,M,EW,EH);
x.translate(M,M);x.fillStyle='rgba(0,0,0,.16)';x.fillRect(EW/2-.6,FH,1.8,EH-FH);x.fillStyle='rgba(255,190,180,.14)';x.fillRect(EW/2-1.6,FH,.8,EH-FH);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,EH-14,EW,.8);x.fillStyle='rgba(255,190,180,.12)';x.fillRect(0,EH-13.2,EW,.6);x.beginPath();x.moveTo(0,0);x.lineTo(EW,0);x.lineTo(EW,FH-5);x.lineTo(EW-5,FH);x.lineTo(5,FH);x.lineTo(0,FH-5);x.closePath();x.fillStyle='rgba(255,200,190,.07)';x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.9;x.beginPath();x.moveTo(0,FH-4.2);x.lineTo(5,FH+.8);x.lineTo(EW-5,FH+.8);x.lineTo(EW,FH-4.2);x.stroke();x.strokeStyle='rgba(255,180,170,.22)';x.lineWidth=.6;x.beginPath();x.moveTo(0,FH-5);x.lineTo(5,FH);x.lineTo(EW-5,FH);x.lineTo(EW,FH-5);x.stroke();x.fillStyle='rgba(12,6,6,.85)';x.font='15px "Shippori Mincho B1",serif';x.textAlign='center';x.textBaseline='middle';x.fillText('〆',EW/2,FH);x.fillStyle=lg(0,0,EW,EH,[0,'rgba(255,255,255,0)',.45,'rgba(255,215,205,.1)',.62,'rgba(255,255,255,0)'],x);x.fillRect(0,0,EW,EH);
var PL=118,pn=mk((PL+2*M)*Q,(10+2*M)*Q);x=pn.getContext('2d');x.scale(Q,Q);x.translate(M,M);
x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=6*Q;x.shadowOffsetX=2*Q;x.shadowOffsetY=4*Q;
x.beginPath();x.moveTo(4,1);x.lineTo(96,1.6);x.lineTo(106,3);x.lineTo(118,5);x.lineTo(106,7);x.lineTo(96,8.4);x.lineTo(4,9);x.arc(4,5,4,PI/2,PI*1.5);x.closePath();
x.fillStyle=lg(0,1,0,9,[0,'#4a4b50',.25,'#131315',.6,'#050506',1,'#1b1b1e'],x);x.fill();x.shadowColor='rgba(0,0,0,0)';
x.fillStyle=lg(0,3,0,7,[0,'#f2da98',.5,'#b78b3a',1,'#6c501f'],x);x.beginPath();x.moveTo(103,3.1);x.lineTo(118,5);x.lineTo(103,6.9);x.closePath();x.fill();x.fillRect(70,1.4,3.2,7.2);
x.strokeStyle='#d6b665';x.lineWidth=1.1;x.beginPath();x.moveTo(10,2.3);x.lineTo(52,2.6);x.stroke();x.fillStyle='#ead08a';x.beginPath();x.arc(52,2.6,1.2,0,TAU);x.fill();
x.strokeStyle='rgba(255,255,255,.38)';x.lineWidth=.7;x.beginPath();x.moveTo(8,3.1);x.lineTo(94,3.4);x.stroke();
var CH=[],n=0;LT.forEach(function(s,a){var y0=a==8?50:a==9?PH-17-3*12.6:22;Array.from(s).forEach(function(ch,b){if(ch!='　')CH.push([ch,148-14*a,y0+b*12.6,.45+n*.032]);n++});n+=2});
var ink=mk(PW*Q,PH*Q),ik=ink.getContext('2d'),nc=0,rf=0,DM=[];for(var i=0;i<28;i++)DM.push({x:R(20,320),y:R(10,285),vx:R(-.5,3),vy:R(-2.5,1.5),r:R(.5,1.3),p:R(0,TAU)});
var LO=rg(150,112,20,290,[0,'rgba(6,4,2,0)',.45,'rgba(6,4,2,.28)',1,'rgba(3,2,1,.86)']),LW=rg(150,100,0,210,[0,'rgba(255,190,110,.17)',1,'rgba(255,190,110,0)']);
return{au:function(){var t0=now(),ch=0,nw=R(1,3),tt;hum('sine',100,.01,400);hum('sine',200,.005,400);loopN('lowpass',600,.5,.03);
[2.58,2.76].forEach(function(s,k){var tt=t0+s,o=AC.createOscillator(),n=AC.createGain(),fl=AC.createBiquadFilter();o.type='square';o.frequency.value=100;fl.type='bandpass';fl.frequency.value=1400;fl.Q.value=1.2;n.gain.setValueAtTime(0,tt);n.gain.linearRampToValueAtTime(.08,tt+.01);n.gain.setValueAtTime(.08,tt+(k?.05:.09));n.gain.linearRampToValueAtTime(0,tt+(k?.07:.11));o.connect(fl);fl.connect(n);n.connect(OUT);o.start(tt);o.stop(tt+.15)});
tt=t0+2.75;[55,58.3,110.6].forEach(function(f,k){var o=AC.createOscillator(),n=AC.createGain();o.frequency.value=f;n.gain.setValueAtTime(0,tt);n.gain.linearRampToValueAtTime(k<2?.05:.02,tt+1.6);n.gain.exponentialRampToValueAtTime(.0001,tt+6);o.connect(n);n.connect(OUT);o.start(tt);o.stop(tt+6.1)});hit(tt,2600,.7,.03,3.5);
return function(dt){while(ch<CH.length&&T>=CH[ch][3]){hit(now()+.01,R(2800,4600),1.5,R(.03,.055),R(.025,.05));ch++}
if((nw-=dt)<=0){nw=R(4,9);var f=[2350,2640,2960,3520][rnd()*4|0],t1=now()+.02;for(var k=0,m=1+(rnd()*3|0);k<m;k++){var tk=t1+k*R(.12,.3),g=R(.05,.08);ping(f,tk,g,2.2,1);ping(f*2.71,tk,g*.4,1.2,1);ping(f*4.16,tk,g*.18,.7,1)}}}},
st:function(dt){DM.forEach(function(d){d.x+=(d.vx+(fb(d.y*.02,T*.2,2)-.5)*6)*dt;d.y+=d.vy*dt;if(d.x>335)d.x=5;if(d.x<5)d.x=335;if(d.y<5)d.y=290;if(d.y>295)d.y=8})},
dr:function(t){c.drawImage(wood,-6,-6,W+12,H+12);
var s=eo((t-2.75)/1.7);c.save();c.translate(219+s*9,199+s*9);c.rotate(EA+s*.03);c.drawImage(en,-EW/2-M,-EH/2-M,EW+2*M,EH+2*M);c.restore();
c.save();c.translate(140,150);c.rotate(-.07);c.translate(-PW/2,-PH/2);c.drawImage(pa,-M,-M,PW+2*M,PH+2*M);
if(t>1.5&&rf<1||t>5&&rf<2){rf=t>5?2:1;nc=0;ik.setTransform(Q,0,0,Q,0,0);ik.clearRect(0,0,PW,PH);ik.font='10.5px "Klee One",serif';ik.textAlign='center';ik.textBaseline='top';ik.fillStyle='#1a2242';ik.globalAlpha=.88}
while(rf&&nc<CH.length&&t-CH[nc][3]>=.2){ik.fillText(CH[nc][0],CH[nc][1],CH[nc][2]);nc++}c.drawImage(ink,0,0,PW,PH);
c.font='10.5px "Klee One",serif';c.textAlign='center';c.textBaseline='top';c.fillStyle='#1a2242';
for(var i=nc;i<CH.length;i++){var h=CH[i],a=(t-h[3])/.2;if(a<=0)break;c.globalAlpha=a>1?.88:a*.88;c.fillText(h[0],h[1],h[2])}
c.globalAlpha=1;c.restore();
c.save();c.translate(64,40);c.rotate(.38);c.drawImage(pn,-PL/2-M,-5-M,PL+2*M,10+2*M);c.restore();
var f=t>2.58&&t<2.68?.45:t>2.76&&t<2.82?.7:1;
c.fillStyle=LO;c.fillRect(-20,-20,W+40,H+40);if(f<1){c.fillStyle='rgba(0,0,0,'+(1-f)*.6+')';c.fillRect(-20,-20,W+40,H+40)}
c.globalCompositeOperation='lighter';c.globalAlpha=f;c.fillStyle=LW;c.fillRect(-20,-20,W+40,H+40);
DM.forEach(function(d){var l=cl(1-Math.hypot(d.x-150,d.y-105)/220,0,1),a=(.25+.5*Math.pow(Math.sin(t*.9+d.p),2))*l*f;if(a>.01)dot(gY,d.x,d.y,d.r*2.6,a*.55)});
c.globalCompositeOperation='source-over';c.globalAlpha=1}}};
SC.c1=function(){
var HZ=172,SX=100,SY=62,sky=lg(0,0,0,HZ,[0,'#262e38',.55,'#58626a',1,'#9aa1a2']),i;
var cA=tile(128,48,.04,.085,5,function(v,p,k,i,j){var a=cl((v-.41)*3,0,1)*vf(j,48),s=.62+.38*(1-j/48);p[k]=182*s;p[k+1]=188*s;p[k+2]=194*s;p[k+3]=a*235}),
cB=tile(110,40,.055,.11,4,function(v,p,k,i,j){var a=cl((v-.5)*2.8,0,1)*vf(j,40);p[k]=52;p[k+1]=60;p[k+2]=70;p[k+3]=a*220}),
fog=tile(120,24,.05,.2,3,function(v,p,k,i,j){p[k]=p[k+1]=p[k+2]=228;p[k+3]=cl((v-.35)*2,0,1)*vf(j,24)*255});
var il=mk(680,160),x=il.getContext('2d');x.scale(2,2);
ridge(x,116,338,80,50,.025,11);x.fillStyle='#58646b';x.fill();ridge(x,150,332,80,34,.04,37);x.fillStyle='#29323a';x.fill();
x.globalCompositeOperation='source-atop';x.fillStyle=lg(0,40,0,80,[0,'rgba(150,160,160,0)',1,'rgba(150,160,160,.32)'],x);x.fillRect(0,0,340,80);x.globalCompositeOperation='source-over';
for(i=0;i<16;i++){var h0=192+R(0,64);x.fillStyle='rgba(208,210,202,'+R(.22,.5)+')';x.fillRect(h0,80-hg(h0,150,332,34,.04,37)*R(.12,.35)-1,R(1.2,2.4),R(.8,1.3))}
var lx=316,lb=80-hg(lx,150,332,34,.04,37);x.fillStyle='#cbd1d1';x.fillRect(lx-1.5,lb-11,3,11.2);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(lx,lb-11,1.5,11.2);x.fillStyle='#232a2e';x.fillRect(lx-1.9,lb-13.5,3.8,2.6);x.beginPath();x.moveTo(lx-2.3,lb-13.5);x.lineTo(lx,lb-15.3);x.lineTo(lx+2.3,lb-13.5);x.fill();
var LX=lx,LY=HZ-80+lb-12.2,SE=sea(HZ,{a:[110,122,126],b:[9,15,19],s:[255,240,215],sx:SX,am:.55,sp:.45});
var sh=mk(88,44),q=sh.getContext('2d');q.scale(2,2);q.fillStyle='#0d1316';
q.beginPath();q.moveTo(2,12);q.lineTo(37,11);q.lineTo(42,9.2);q.lineTo(39.5,16);q.lineTo(5,16);q.closePath();q.fill();q.fillRect(14,7,16,4.6);q.fillRect(17,4.8,9,2.6);q.fillRect(21,1.4,3,4);q.fillRect(33,0,.6,11);q.fillRect(8,3,.5,9);
q.fillStyle='#7a2219';q.fillRect(21,2.3,3,1);q.fillStyle='rgba(190,200,202,.4)';for(i=0;i<5;i++)q.fillRect(15.5+i*2.8,8.3,1.2,1);q.fillStyle='rgba(205,214,216,.22)';q.fillRect(14,7,16,.6);q.fillRect(4,11.6,33,.5);
var SM=[],FO=[],eS={},eF={},GU=[];for(i=0;i<3;i++)GU.push({x:R(10,200),y:R(84,130),v:R(6,11),s:R(4.5,6.5),p:R(0,TAU)});
function ship(t){return[-34+200*eo(t/12)+t*.5,HZ+36+Math.sin(t*1.3)*.6]}
function horn(tt,d){[[82,.08],[123.5,.05],[164,.03]].forEach(function(p){var o=AC.createOscillator(),n=AC.createGain(),fl=AC.createBiquadFilter(),lf=AC.createOscillator(),m=AC.createGain();o.type='sawtooth';o.frequency.value=p[0];lf.frequency.value=4.6;m.gain.value=p[0]*.006;lf.connect(m);m.connect(o.frequency);fl.type='lowpass';fl.frequency.value=650;n.gain.setValueAtTime(0,tt);n.gain.linearRampToValueAtTime(p[1],tt+.3);n.gain.setValueAtTime(p[1],tt+d);n.gain.linearRampToValueAtTime(0,tt+d+.8);o.connect(fl);fl.connect(n);n.connect(OUT);n.connect(REV);o.start(tt);lf.start(tt);o.stop(tt+d+.9);lf.stop(tt+d+.9)})}
return{au:function(){var lo=loopN('lowpass',420,.6,.08),hi=loopN('bandpass',2200,.5,.02),wd=loopN('bandpass',700,.7,.02),nw=.5,ng=1,tt=now()+1.4;horn(tt,1.9);horn(tt+3.1,.5);
return function(dt){if((nw-=dt)<=0){nw=R(5,8);surge(lo,.07,R(.2,.26));surge(hi,.015,R(.05,.06))}if((ng-=dt)<=0){ng=R(1.5,3);wd.gain.setTargetAtTime(R(.012,.035),now(),.8);wd.fl.frequency.setTargetAtTime(R(450,900),now(),.8)}}},
st:function(dt){var s=ship(T);
em(eS,8,dt,function(){SM.push({x:s[0]+.6,y:s[1]-17.5,vx:R(-15,-9),vy:R(-6,-3),l:0,L:R(3,4.2)})});
em(eF,34,dt,function(){var u=rnd()<.5?-1:1;FO.push({x:s[0]-21,y:s[1]+.4,vx:R(-6,-3),vy:u*R(.8,2.4),l:0,L:R(2,3.4)})});
pu(SM,dt,function(p){p.vx*=.995;p.vy*=.99});pu(FO,dt);
GU.forEach(function(g){g.x+=g.v*dt;g.y+=Math.sin(T*.5+g.p)*2*dt;if(g.x>360){g.x=-20;g.y=R(84,130)}})},
dr:function(t){var o,s=ship(t),lf=Math.pow(Math.max(0,Math.sin(t*1.2-.6)),30);c.fillStyle=sky;c.fillRect(-20,-20,W+40,HZ+20);
sun(SX,SY,15,[255,244,228],.5);
o=-(t*2.2)%(W*1.6);c.drawImage(cA,o,-8,W*1.6,128);c.drawImage(cA,o+W*1.6,-8,W*1.6,128);
o=-(t*4.6)%(W*1.4);c.drawImage(cB,o,46,W*1.4,96);c.drawImage(cB,o+W*1.4,46,W*1.4,96);
c.globalCompositeOperation='lighter';dot(gY,SX,SY,64,.2);c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.drawImage(il,0,HZ-80,W,80);SE(t,.6);
c.globalCompositeOperation='lighter';if(lf>.01){dot(gW,LX,LY,3+9*lf,lf);dot(gY,LX,LY,34,lf*.22)}
FO.forEach(function(p){var q=p.l/p.L;dot(gW,p.x,p.y,1.2+q*2,(1-q)*.24)});c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.save();c.translate(s[0],s[1]);c.rotate(Math.sin(t*1.5)*.022);c.drawImage(sh,-25,-18.4,50.6,25.3);c.restore();
SM.forEach(function(p){var q=p.l/p.L;dot(sD,p.x,p.y,1.8+q*8,(1-q)*.32*Math.min(1,p.l*4))});
c.globalCompositeOperation='screen';c.globalAlpha=.26;o=-(t*3)%(W*1.5);c.drawImage(fog,o,HZ-18,W*1.5,36);c.drawImage(fog,o+W*1.5,HZ-18,W*1.5,36);
c.globalCompositeOperation='source-over';c.globalAlpha=1;
GU.forEach(function(g){bird(g.x,g.y,g.s,t,g.p,'rgba(28,32,37,.8)')})}}};
SC.c2=function(){
var TOP=12,SWD=28,OF=-9,tex=px(170,110,function(i,j,p,k){var v=.5+(fb(i*.5,j*.08,2)-.5)*.6+(rnd()-.5)*.35;p[k]=p[k+1]=p[k+2]=cl(v,0,1)*255;p[k+3]=255}),
dk=lg(0,0,0,232,[0,'rgba(0,0,0,.62)',.5,'rgba(0,0,0,.2)',1,'rgba(0,0,0,.42)']),flr=lg(0,200,0,H,[0,'#15100c',1,'#050302']),
bz=lg(131,0,169,0,[0,'#1b140d',.35,'#5d4833',.55,'#3a2c1f',1,'#110c07']),top=lg(0,213,0,219,[0,'#8d877b',1,'#dcd7cb']),shd=lg(0,219,0,266,[0,'rgba(0,0,0,0)',1,'rgba(0,0,0,.6)']),
SM=[],eI=[{},{},{}],TP=[[143.5,186],[150,182],[156.5,187]];
function candle(X,t,i){var f=.85+.15*fb(t*7+i*20,i*5,2),sw=(fb(t*3+i*9,2,2)-.5)*1.8,fx=X+sw,fh=9*f;
c.fillStyle=lg(X-9,0,X+9,0,[0,'#2c2112',.4,'#a37c3b',.6,'#6e5226',1,'#1d150b']);c.beginPath();c.moveTo(X-9,216);c.lineTo(X+9,216);c.lineTo(X+4,210);c.lineTo(X-4,210);c.closePath();c.fill();c.fillRect(X-2.2,195,4.4,15.5);
c.fillStyle=lg(X-3.5,0,X+3.5,0,[0,'#8a857b',.35,'#f1ece1',.7,'#d6d0c2',1,'#77726a']);c.fillRect(X-3.5,170,7,26);
c.strokeStyle='#1a1208';c.lineWidth=.6;c.beginPath();c.moveTo(X,170);c.lineTo(X+sw*.25,167);c.stroke();
c.globalCompositeOperation='lighter';dot(gO,fx,165,50,.12*f);dot(gY,fx,163,13,.5*f);c.globalAlpha=1;
c.fillStyle=rg(fx,165.5,0,fh,[0,'rgba(255,250,230,.95)',.45,'rgba(255,205,120,.85)',1,'rgba(255,120,40,0)']);c.beginPath();c.moveTo(X,168);c.quadraticCurveTo(fx-3.4,164.5,fx,168-fh*1.3);c.quadraticCurveTo(fx+3.4,164.5,X,168);c.fill();
c.globalCompositeOperation='source-over';return f}
return{au:function(){var nb=.6,nk=1.6;loopN('lowpass',300,.5,.025);return function(dt){if((nb-=dt)<=0){nb=R(9,13);bell(R(690,720),now()+.02,.14,7)}if(T>1.5&&(nk-=dt)<=0){nk=.62+R(-.02,.02);var tt=now()+.02;ping(560,tt,.07,.09,1);hit(tt,900,2,.03,.05)}}},
st:function(dt){TP.forEach(function(tp,i){em(eI[i],22,dt,function(){SM.push({x:tp[0]+R(-.3,.3),y:tp[1],vx:R(-1,1),vy:R(-16,-12),l:0,L:R(3.4,4.8),s:R(.8,1.3)})})});
pu(SM,dt,function(p,dt){var k=cl((p.l-.4)/1.2,0,1);p.vx+=((fb(p.x*.05,p.y*.045-T*.35,2)-.5)*230*k-p.vx*.5)*dt;p.vy-=1.5*dt})},
dr:function(t){var X,u,s,f;c.fillStyle=flr;c.fillRect(-20,190,W+40,H);
for(X=-6;X<W+6;X+=2){s=((Math.floor((X-OF)/SWD)%2)+2)%2;f=.5*Math.sin(X*.19+t*.5+.8*Math.sin(t*.2))+.3*Math.sin(X*.071-t*.33)+.2*Math.sin(X*.43+t*.9);var sh=.62+.38*f,hm=212+3*Math.sin(X*.05+t*.8)+2*Math.sin(X*.13-t*.6),b=14+34*sh;c.fillStyle=s?rgba(220*sh,216*sh,205*sh,1):rgba(b,b*.96,b*.93,1);c.fillRect(X,TOP-2,2.3,hm-TOP+2)}
c.globalCompositeOperation='overlay';c.globalAlpha=.3;c.drawImage(tex,-6,TOP,W+12,205);c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.fillStyle=dk;c.fillRect(-20,-20,W+40,252);
c.beginPath();c.moveTo(-10,TOP);for(X=-10;X<=W+10;X+=4){u=((X-OF)%56+56)%56/56;c.lineTo(X,TOP+2.6*Math.sin(PI*u))}c.strokeStyle='#15100c';c.lineWidth=3.4;c.stroke();c.strokeStyle='rgba(255,220,180,.12)';c.lineWidth=.8;c.stroke();
c.save();c.beginPath();c.moveTo(26,217);c.lineTo(314,217);for(X=314;X>=26;X-=2)c.lineTo(X,262+1.6*(.5*Math.sin(X*.31+.7)+.3*Math.sin(X*.12+2)+.2*Math.sin(X*.73)));c.closePath();c.clip();
for(X=26;X<314;X+=2){f=.5*Math.sin(X*.31+.7)+.3*Math.sin(X*.12+2)+.2*Math.sin(X*.73);s=.56+.3*f;c.fillStyle=rgba(222*s,218*s,208*s,1);c.fillRect(X,217,2.3,50)}
c.fillStyle=shd;c.fillRect(26,217,288,51);c.restore();c.fillStyle=top;c.fillRect(26,213,288,5.5);
var f1=candle(92,t,0),f2=candle(208,t,1);
c.globalCompositeOperation='lighter';c.fillStyle=rg(92,165,0,150,[0,'rgba(255,170,90,'+.12*f1+')',1,'rgba(255,170,90,0)']);c.fillRect(-20,-20,W+40,H+40);c.fillStyle=rg(208,165,0,150,[0,'rgba(255,170,90,'+.12*f2+')',1,'rgba(255,170,90,0)']);c.fillRect(-20,-20,W+40,H+40);c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.fillStyle=bz;c.beginPath();c.moveTo(131,201);c.quadraticCurveTo(131,215,141,217);c.lineTo(159,217);c.quadraticCurveTo(169,215,169,201);c.closePath();c.fill();
c.fillStyle='#241b12';c.beginPath();c.ellipse(150,201,19,3.4,0,0,TAU);c.fill();c.fillStyle='#69625a';c.beginPath();c.ellipse(150,201,16,2.3,0,0,TAU);c.fill();
c.strokeStyle='rgba(235,195,135,.35)';c.lineWidth=.7;c.beginPath();c.ellipse(150,201,19,3.4,0,PI,TAU);c.stroke();
c.strokeStyle='#4a3220';c.lineWidth=.9;c.beginPath();TP.forEach(function(p,i){c.moveTo(146+i*4,201);c.lineTo(p[0],p[1])});c.stroke();
c.globalCompositeOperation='lighter';TP.forEach(function(p,i){var a=.75+.25*Math.sin(t*3+i*2);dot(gO,p[0],p[1],3,a);dot(gY,p[0],p[1],1.2,a)});
c.globalCompositeOperation='screen';SM.forEach(function(p){var q=p.l/p.L;dot(sL,p.x,p.y,p.s*(1+p.l*2.6),.12*(1-q)*Math.min(1,p.l*3))});
c.globalCompositeOperation='source-over';c.globalAlpha=1}}};
SC.c3=function(){
var Q=1.5,sky=lg(0,0,0,220,[0,'#05060b',.5,'#0f131d',.78,'#16141a',1,'#1b130f']),fo=mk(W*Q,H*Q),x=fo.getContext('2d'),i;x.scale(Q,Q);
function can(b,a,f,o,col){x.beginPath();x.moveTo(-10,H);for(var X=-10;X<=W+10;X++)x.lineTo(X,b-a*(.55*fb(X*f+o,o,3)+.45*fb(X*f*5+o,o+3,2)));x.lineTo(W+10,H);x.closePath();x.fillStyle=col;x.fill()}
can(160,64,.02,3,'#0d0f13');can(176,46,.03,9,'#070809');
x.drawImage(px(170,60,function(i,j,p,k){var v=fb(i*.22,j*.3,3)*.7+rnd()*.3,l=.4+.6*j/60;p[k]=30*v*l+7;p[k+1]=24*v*l+5;p[k+2]=19*v*l+4;p[k+3]=255}),-4,204,W+8,100);
function kago(X){x.strokeStyle='#0a0605';x.lineWidth=1.7;x.beginPath();x.moveTo(X-12,246);x.lineTo(X-1,201);x.moveTo(X+12,246);x.lineTo(X+1,201);x.moveTo(X,248);x.lineTo(X,201);x.stroke();x.fillStyle='#0a0605';x.beginPath();x.moveTo(X-14,188);x.lineTo(X+14,188);x.lineTo(X+8,202);x.lineTo(X-8,202);x.closePath();x.fill();x.strokeStyle='rgba(255,140,70,.45)';x.lineWidth=.6;x.beginPath();for(var k=-2;k<=2;k++){x.moveTo(X+k*5.3,188.5);x.lineTo(X+k*3,201.5)}x.moveTo(X-14,188.3);x.lineTo(X+14,188.3);x.stroke()}
kago(58);kago(242);
var tr=mk(W*Q,H*Q);x=tr.getContext('2d');x.scale(Q,Q);
function pil(X,ln,o){x.beginPath();x.moveTo(X-4.3,236);x.lineTo(X-3.4+ln,106);x.lineTo(X+3.4+ln,106);x.lineTo(X+4.3,236);x.closePath();
x.fillStyle=lg(X-4.3,0,X+4.3,0,o<0?[0,'#5a1209',.12,'#f07043',.32,'#c9442a',.75,'#6e1c0f',1,'#2a0805']:[0,'#2a0805',.25,'#6e1c0f',.68,'#c9442a',.88,'#f07043',1,'#5a1209'],x);x.fill();
x.fillStyle=lg(X-4.9,0,X+4.9,0,[0,'#050303',.5,'#1f1311',1,'#050303'],x);x.fillRect(X-4.9,223,9.8,13)}
pil(113,2.4,-1);pil(187,-2.4,1);
x.fillStyle=lg(0,126,0,133,[0,'#4a1309',.5,'#a5361f',1,'#e45d35'],x);x.fillRect(93,126,114,7);x.fillStyle='rgba(0,0,0,.4)';x.fillRect(93,126,2.2,7);x.fillRect(204.8,126,2.2,7);
x.fillStyle=lg(0,110,0,126,[0,'#5a170c',1,'#b13b22'],x);x.fillRect(146.5,110,7,16);x.fillStyle='#120807';x.fillRect(143.5,111.5,13,12);x.strokeStyle='rgba(220,170,90,.5)';x.lineWidth=.6;x.strokeRect(144.6,112.6,10.8,9.8);
x.fillStyle=lg(0,104,0,110.5,[0,'#4d1309',.6,'#a8341e',1,'#da5530'],x);x.fillRect(89,104,122,6.5);
x.beginPath();x.moveTo(74,84);x.quadraticCurveTo(150,98.5,226,84);x.lineTo(221,96.5);x.quadraticCurveTo(150,106.5,79,96.5);x.closePath();x.fillStyle=lg(0,84,0,106,[0,'#0a0605',.55,'#170d0a',1,'#3e1d14'],x);x.fill();
x.strokeStyle='rgba(255,160,100,.4)';x.lineWidth=.9;x.beginPath();x.moveTo(79,96.5);x.quadraticCurveTo(150,106.5,221,96.5);x.stroke();x.strokeStyle='rgba(255,200,150,.13)';x.lineWidth=.6;x.beginPath();x.moveTo(74.5,84.4);x.quadraticCurveTo(150,98.9,225.5,84.4);x.stroke();
x.globalCompositeOperation='source-atop';x.fillStyle=lg(0,84,0,236,[0,'rgba(0,0,0,.4)',.45,'rgba(0,0,0,.12)',1,'rgba(0,0,0,0)'],x);x.fillRect(0,0,W,H);
x.drawImage(px(170,150,function(i,j,p,k){var v=fb(i*.25,j*.25,3);p[k]=p[k+1]=p[k+2]=0;p[k+3]=cl((v-.55)*2.5,0,1)*90}),0,0,W,H);x.globalCompositeOperation='source-over';
var fog=tile(120,30,.05,.16,3,function(v,p,k,i,j){p[k]=255;p[k+1]=220;p[k+2]=190;p[k+3]=cl((v-.42)*2,0,1)*vf(j,30)*255});
var F=[58,242],FL=[],SP=[],SM=[],e=[{},{},{},{},{},{}],ST=[];for(i=0;i<26;i++)ST.push([R(5,250),R(5,90),R(.3,.9),R(0,TAU)]);
function shide(t){c.strokeStyle='#3b2a17';c.lineWidth=2.2;c.beginPath();c.moveTo(117,139);c.quadraticCurveTo(150,151,183,139);c.stroke();c.strokeStyle='rgba(255,190,120,.28)';c.lineWidth=.7;c.stroke();
for(var i=0;i<4;i++){var u=(i+1)/5,X=117+66*u,Y=139+24*u*(1-u),a=Math.sin(t*1.6+i*1.3)*.13+(fb(t*.9,i*3,2)-.5)*.3;c.save();c.translate(X,Y);c.rotate(a);c.fillStyle='#e8e2d4';c.fillRect(-1.3,0,2.6,5);c.fillRect(.2,5,2.6,5);c.fillRect(-1.3,10,2.6,5);c.fillRect(.2,15,2.6,4.5);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(.6,0,.7,19.5);c.restore()}}
return{au:function(){var nd=.4,nb=R(5,8),bc=0,ms=hum('sine',4300,0,9000),nm=1;loopN('lowpass',170,.7,.1);
return function(dt){var tt,k;if(rnd()<36*dt)hit(now()+R(0,.02),R(1400,5200),R(.7,2),R(.04,.13),R(.008,.03));if(rnd()<2.5*dt)hit(now()+.01,R(500,900),1,R(.1,.2),.06);
if((nd-=dt)<=0){tt=now()+.02;drum(tt,58,.32,1.1);if(++bc%4==3){drum(tt+.32,58,.25,.9);nd=2.9}else nd=2.6}
if((nb-=dt)<=0){nb=R(6,10);tt=now()+.02;for(k=0;k<12;k++)ping(R(3800,5600),tt+R(0,.4),R(.02,.04),R(.3,.6),1)}
if((nm-=dt)<=0){nm=R(.7,1.1);tt=now()+.02;for(k=0;k<9;k++){ms.gain.setValueAtTime(.012,tt+k*.03);ms.gain.setValueAtTime(0,tt+k*.03+.018)}}}},
st:function(dt){F.forEach(function(fx,i){em(e[i],85,dt,function(){FL.push({x:fx+R(-8,8),y:188+R(-1,2),vx:R(-6,6),vy:R(-55,-30),l:0,L:R(.45,.9),s:R(7,12)})});em(e[i+2],16,dt,function(){SP.push({x:fx+R(-6,6),y:184,vx:R(-14,14),vy:R(-105,-60),l:0,L:R(1.4,2.8),s:R(.8,1.5),p:R(0,TAU)})});em(e[i+4],6,dt,function(){SM.push({x:fx+R(-5,5),y:160,vx:R(-3,7),vy:R(-22,-15),l:0,L:R(3,4.4),s:R(6,9)})})});
pu(FL,dt,function(p,dt){p.vy-=32*dt;p.vx+=(fb(p.x*.06,T*2.5,2)-.5)*100*dt});pu(SP,dt,function(p,dt){p.vy*=1-.6*dt;p.vx+=(fb(p.y*.05,T+p.p,2)-.5)*130*dt});pu(SM,dt,function(p,dt){p.vx+=4*dt})},
dr:function(t){var o;c.fillStyle=sky;c.fillRect(-20,-20,W+40,H+40);
c.globalCompositeOperation='lighter';ST.forEach(function(s){dot(gW,s[0],s[1],s[2]*2,(.35+.35*Math.sin(t*1.7+s[3]))*.5)});c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.drawImage(fo,0,0,W,H);c.drawImage(tr,0,0,W,H);shide(t);
SM.forEach(function(p){var q=p.l/p.L;dot(sD,p.x,p.y,p.s*(1+q*2.4),.32*(1-q)*Math.min(1,p.l*2))});
c.globalCompositeOperation='screen';c.globalAlpha=.09;o=-(t*4)%(W*1.5);c.drawImage(fog,o,120,W*1.5,90);c.drawImage(fog,o+W*1.5,120,W*1.5,90);
c.globalCompositeOperation='lighter';c.globalAlpha=1;F.forEach(function(fx,i){var f=.78+.22*fb(t*7+i*13,i*4,2);c.fillStyle=rg(fx,186,0,215,[0,'rgba(255,140,60,'+.36*f+')',.28,'rgba(255,105,40,'+.13*f+')',1,'rgba(255,80,30,0)']);c.fillRect(-20,-20,W+40,H+40)});
fire(FL);SP.forEach(function(p){var q=p.l/p.L;dot(gY,p.x,p.y,p.s*2.2,(1-q)*(.6+.4*Math.sin(t*25+p.p)))});
c.globalCompositeOperation='source-over';c.globalAlpha=1}}};
SC.c4=function(){
var HZ=190,sky=lg(0,0,0,HZ,[0,'#07090c',.6,'#151b21',1,'#2c343a']);
function cc(r,g,b,th,a,h){return function(v,p,k,i,j){p[k]=r;p[k+1]=g;p[k+2]=b;p[k+3]=cl((v-th)*a,0,1)*vf(j,h)*255}}
var cF=tile(150,56,.035,.08,5,cc(50,57,66,.34,2.4,56)),cL=tile(150,56,.035,.08,5,cc(178,190,222,.34,2.4,56)),cM=tile(140,50,.045,.09,5,cc(25,29,35,.42,2.6,50)),cN=tile(130,40,.06,.12,4,cc(10,12,15,.5,2.8,40));
var il=mk(680,140),x=il.getContext('2d');x.scale(2,2);ridge(x,138,336,70,36,.035,21);x.fillStyle='#07090b';x.fill();
var hb=70-hg(236,138,336,36,.035,21)+1.5;x.beginPath();x.moveTo(219,hb-4.5);x.quadraticCurveTo(222.5,hb-6,226,hb-10);x.lineTo(246,hb-10);x.quadraticCurveTo(249.5,hb-6,253,hb-4.5);x.closePath();x.fill();x.fillRect(222,hb-4.6,28,5);
var WX=231,WY=HZ-70+hb-2.2,SE=sea(HZ,{a:[40,48,54],b:[5,7,9],s:[190,205,255],sx:220,am:.95,sp:1.4,fm:.9,sw:.32});
var RN=[[90,6,9,.17,.55,520],[70,11,16,.24,.85,700],[34,20,30,.2,1.35,950]].map(function(a){var d=[];for(var i=0;i<a[0];i++)d.push([R(-20,W+80),R(-30,H),R(a[1],a[2])]);return{d:d,a:a}});
var nx=1.05,bt=-9,BL=null,bx=200,TH=null;
function sub(P,n,dy){for(var l=0;l<n;l++){var N=[P[0]];for(var i=1;i<P.length;i++){var a=P[i-1],b=P[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);N.push([(a[0]+b[0])/2+R(-1,1)*L*.22,(a[1]+b[1])/2+R(-1,1)*L*dy]);N.push(b)}P=N}return P}
function bolt(){var x0=R(150,290),P=sub([[x0,-6],[x0+R(-50,40),HZ-R(-2,14)]],6,.08),B=[P];bx=P[P.length-1][0];for(var k=0;k<3;k++){var s=P[Math.floor(R(8,P.length*.6))];B.push(sub([s,[s[0]+R(-60,60),s[1]+R(30,70)]],4,.05))}return B}
function fla(s){return s<0?0:s<.07?1:s<.13?.12:s<.24?.85:s<.65?.85*(1-(s-.24)/.41):0}
return{au:function(){var wd=loopN('bandpass',450,.9,.05),sw=loopN('lowpass',260,.7,.09),ng=1,nw=2;loopN('bandpass',3200,.35,.11);loopN('highpass',6000,.5,.03);
TH=function(){var tt=now()+R(.25,.55);hit(tt,2200,.4,.6,.5,'lowpass',400);hit(tt,5000,.5,.12,.25,'highpass');for(var k=0;k<8;k++)hit(tt+.12+k*R(.12,.45),R(80,240),.6,R(.35,.6),R(1.4,2.8),'lowpass')};
return function(dt){if((ng-=dt)<=0){ng=R(1.2,2.6);wd.gain.setTargetAtTime(R(.02,.09),now(),.6);wd.fl.frequency.setTargetAtTime(R(300,800),now(),.7)}if((nw-=dt)<=0){nw=R(4,7);surge(sw,.06,.14)}}},
cam:function(t){var s=t-bt-.5;if(s<0||s>.5)return[0,0];var a=1.6*(1-s/.5);return[Math.sin(t*83)*a,Math.cos(t*71)*a*.6]},
st:function(dt){if(T>=nx){BL=bolt();bt=T;nx=T+R(3.6,6.4);if(SN&&TH)TH()}RN.forEach(function(L){var v=L.a[5];L.d.forEach(function(p){p[1]+=v*dt;p[0]-=v*.32*dt;if(p[1]>H+20){p[1]-=H+60;p[0]=R(-20,W+80)}if(p[0]<-30)p[0]+=W+100})})},
dr:function(t){var fl=fla(t-bt),o;c.fillStyle=sky;c.fillRect(-20,-20,W+40,HZ+20);
o=-(t*6)%(W*1.6);c.drawImage(cF,o,-10,W*1.6,150);c.drawImage(cF,o+W*1.6,-10,W*1.6,150);
if(fl>0){c.globalCompositeOperation='lighter';c.globalAlpha=fl*.9;c.drawImage(cL,o,-10,W*1.6,150);c.drawImage(cL,o+W*1.6,-10,W*1.6,150);c.globalCompositeOperation='source-over';c.globalAlpha=1}
o=-(t*10)%(W*1.5);c.drawImage(cM,o,10,W*1.5,140);c.drawImage(cM,o+W*1.5,10,W*1.5,140);
if(fl>0&&BL){c.globalCompositeOperation='lighter';BL.forEach(function(P,i){var w=i?.5:1;[[10*w,.08],[4*w,.18],[1.7*w,.95]].forEach(function(s,j){c.strokeStyle=(j<2?'rgba(150,175,255,':'rgba(245,248,255,')+s[1]*fl+')';c.lineWidth=s[0];c.beginPath();P.forEach(function(p,k){k?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.stroke()})});c.globalCompositeOperation='source-over';c.globalAlpha=1}
o=-(t*20)%(W*1.5);c.drawImage(cN,o,60,W*1.5,110);c.drawImage(cN,o+W*1.5,60,W*1.5,110);
c.drawImage(il,0,HZ-70,W,70);
c.globalCompositeOperation='lighter';dot(gY,WX,WY,5,.7*(.85+.15*Math.sin(t*9)));dot(gO,WX,WY,14,.25);c.globalCompositeOperation='source-over';c.globalAlpha=1;
SE(t,fl*.7,fl,bx);
RN.forEach(function(L){c.strokeStyle='rgba(185,198,210,'+(L.a[3]+fl*.25)+')';c.lineWidth=L.a[4];c.beginPath();L.d.forEach(function(p){c.moveTo(p[0],p[1]);c.lineTo(p[0]+p[2]*.32,p[1]-p[2])});c.stroke()});
if(fl>0){c.fillStyle='rgba(205,218,255,'+fl*.18+')';c.fillRect(-20,-20,W+40,H+40)}}}};
SC.c5=function(){
var flr=px(170,150,function(i,j,p,k){var v=(.6+.4*(j%2?.82:1))*(.8+.35*fb(i*.06,j*.5,3))+(rnd()-.5)*.08;p[k]=40*v;p[k+1]=35*v;p[k+2]=23*v;p[k+3]=255});
var EW=64,EH=160,FH=34,Q=1.5,GW=Math.round(EW*Q),GH=Math.round(EH*Q),ba=mk(GW,GH),x=ba.getContext('2d'),i,j;x.scale(Q,Q);
x.drawImage(px(EW,EH,function(i,j,p,k){var v=fb(i*.09,j*.09,3)*.7+rnd()*.3;p[k]=124+48*v;p[k+1]=17+13*v;p[k+2]=23+13*v;p[k+3]=255}),0,0,EW,EH);
x.fillStyle='rgba(0,0,0,.16)';x.fillRect(EW/2-.6,FH,1.8,EH-FH);x.fillStyle='rgba(255,190,180,.14)';x.fillRect(EW/2-1.6,FH,.8,EH-FH);x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,EH-14,EW,.8);x.fillStyle='rgba(255,190,180,.12)';x.fillRect(0,EH-13.2,EW,.6);x.beginPath();x.moveTo(0,0);x.lineTo(EW,0);x.lineTo(EW,FH-5);x.lineTo(EW-5,FH);x.lineTo(5,FH);x.lineTo(0,FH-5);x.closePath();x.fillStyle='rgba(255,200,190,.07)';x.fill();x.strokeStyle='rgba(0,0,0,.35)';x.lineWidth=.9;x.beginPath();x.moveTo(0,FH-4.2);x.lineTo(5,FH+.8);x.lineTo(EW-5,FH+.8);x.lineTo(EW,FH-4.2);x.stroke();x.strokeStyle='rgba(255,180,170,.22)';x.lineWidth=.6;x.beginPath();x.moveTo(0,FH-5);x.lineTo(5,FH);x.lineTo(EW-5,FH);x.lineTo(EW,FH-5);x.stroke();x.fillStyle='rgba(12,6,6,.85)';x.font='17px "Shippori Mincho B1",serif';x.textAlign='center';x.textBaseline='middle';x.fillText('〆',EW/2,FH);x.fillStyle=lg(0,0,EW,EH,[0,'rgba(255,255,255,0)',.45,'rgba(255,215,205,.1)',.62,'rgba(255,255,255,0)'],x);x.fillRect(0,0,EW,EH);
var B=x.getImageData(0,0,GW,GH).data,N=GW*GH,BV=new Float32Array(N),mn=9,mx=-9;
for(j=0;j<GH;j++)for(i=0;i<GW;i++){var lx=i/Q,ly=j/Q,v=.7*Math.hypot(lx,EH-ly)/Math.hypot(EW,EH)+.3*fb(lx*.04+3,ly*.04+7,4);BV[j*GW+i]=v;if(v<mn)mn=v;if(v>mx)mx=v}
for(i=0;i<N;i++)BV[i]=(BV[i]-mn)/(mx-mn);
var bc=mk(GW,GH),bx=bc.getContext('2d'),bd=bx.createImageData(GW,GH),O=bd.data,CP=[];
for(i=0;i<600;i++){var a=R(0,EW),b=R(0,EH);CP.push([a,b,BV[Math.min(GH-1,Math.floor(b*Q))*GW+Math.min(GW-1,Math.floor(a*Q))]])}
var EX=150,EY=148,EA=.6,CA=Math.cos(EA),SA=Math.sin(EA);
function ws(a,b){var X=a-EW/2,Y=b-EH/2;return[EX+X*CA-Y*SA,EY+X*SA+Y*CA]}
function th(t){return t<1?-.06:Math.min(.72,-.06+.068*(t-1))}
function burn(t){var h=th(t),f0=.8+.2*Math.sin(t*13);for(var i=0,k=0;i<N;i++,k+=4){var d=BV[i]-h,q,g;if(d<0){O[k+3]=0;continue}O[k+3]=255;
if(d<.02){q=d/.02;g=f0*(.85+.15*Math.sin(BV[i]*90+t*9));O[k]=255;O[k+1]=(225-115*q)*g;O[k+2]=(140-120*q)*g}
else if(d<.07){q=(d-.02)/.05;g=cl(1-(d-.02)/.016,0,1)*f0;q*=q;O[k]=22+(B[k]*.4-22)*q+190*g;O[k+1]=12+(B[k+1]*.4-12)*q+55*g;O[k+2]=8+(B[k+2]*.4-8)*q}
else if(d<.15){q=(d-.07)/.08;var m=.4+.6*q;O[k]=B[k]*m+(1-m)*40;O[k+1]=B[k+1]*m+(1-m)*14;O[k+2]=B[k+2]*m}
else{O[k]=B[k];O[k+1]=B[k+1];O[k+2]=B[k+2]}}bx.putImageData(bd,0,0)}
var FL=[],EM=[],AS=[],SM=[],eF={},eE={},eA={},eS={},cd=[],q0=ws(0,EH),fx=q0[0],fy=q0[1],ig=0;
return{au:function(){var rr=loopN('lowpass',220,.7,0),d1=hum('sine',49,0,200),d2=hum('sine',51.7,0,200),gn=0;
return function(dt){var n=cd.length,tt;if(!gn&&T>.95){gn=1;tt=now()+.02;hit(tt,3500,.7,.3,.12,'highpass');hit(tt+.05,300,.8,.35,.7,'lowpass',2400);rr.gain.setTargetAtTime(.09,tt+.2,1.2);d1.gain.setTargetAtTime(.05,tt+.5,2);d2.gain.setTargetAtTime(.04,tt+.5,2)}
if(n&&rnd()<(6+n*.35)*dt)hit(now()+R(0,.02),R(1800,6000),R(.8,2.2),R(.03,.09),R(.006,.025))}},
st:function(dt){var h=th(T),sx=0,sy=0,n,i;cd.length=0;CP.forEach(function(p){var d=p[2]-h;if(d>0&&d<.03){cd.push(p);var w=ws(p[0],p[1]);sx+=w[0];sy+=w[1]}});n=cd.length;
if(!ig&&T>1){ig=1;for(i=0;i<24;i++)EM.push({x:q0[0]+R(-3,3),y:q0[1]+R(-3,3),vx:R(-40,40),vy:R(-80,-20),l:0,L:R(.6,1.6),s:R(.6,1.2),p:R(0,TAU)})}
if(n){var k=Math.min(1,dt*3),pk=function(){var p=cd[Math.floor(rnd()*n)];return ws(p[0],p[1])};fx+=(sx/n-fx)*k;fy+=(sy/n-fy)*k;
em(eF,Math.min(120,n*1.7),dt,function(){var w=pk();FL.push({x:w[0],y:w[1],vx:R(-6,6),vy:R(-48,-26),l:0,L:R(.45,.85),s:R(6,11)})});
em(eE,Math.min(16,n*.25),dt,function(){var w=pk();EM.push({x:w[0],y:w[1],vx:R(-10,10),vy:R(-48,-18),l:0,L:R(1.4,3.2),s:R(.7,1.3),p:R(0,TAU)})});
em(eA,Math.min(4,n*.06),dt,function(){var w=pk();AS.push({x:w[0],y:w[1]-3,vx:R(-6,6),vy:R(-22,-10),l:0,L:R(2.5,4),s:R(1,2.2),r:R(0,TAU),vr:R(-3,3)})});
em(eS,Math.min(8,n*.12),dt,function(){var w=pk();SM.push({x:w[0],y:w[1]-10,vx:R(-4,4),vy:R(-24,-15),l:0,L:R(2.6,3.8),s:R(5,8)})})}
pu(FL,dt,function(p,dt){p.vy-=30*dt;p.vx+=(fb(p.x*.07,T*2.6,2)-.5)*90*dt});pu(EM,dt,function(p,dt){p.vy*=1-.5*dt;p.vx+=(fb(p.y*.05,T+p.p,2)-.5)*90*dt});pu(AS,dt,function(p,dt){p.r+=p.vr*dt;p.vx+=(fb(p.y*.04,T*.7+p.r,2)-.5)*30*dt});pu(SM,dt,function(p,dt){p.vx+=3*dt})},
dr:function(t){c.drawImage(flr,-8,-8,W+16,H+16);burn(t);c.save();c.translate(EX,EY);c.rotate(EA);c.drawImage(bc,-EW/2,-EH/2,EW,EH);c.restore();
var f=.8+.2*fb(t*7,3,2),lt=cl((t-1)*1.5,0,1);
c.fillStyle=rg(fx,fy,10,250,[0,'rgba(0,0,0,'+(.46-.4*lt*f)+')',.5,'rgba(0,0,0,'+(.74-.2*lt)+')',1,'rgba(0,0,0,.93)']);c.fillRect(-20,-20,W+40,H+40);
c.globalCompositeOperation='lighter';c.globalAlpha=1;c.fillStyle=rg(fx,fy,0,185,[0,'rgba(255,135,50,'+.44*f*lt+')',.35,'rgba(255,100,35,'+.15*f*lt+')',1,'rgba(255,80,20,0)']);c.fillRect(-20,-20,W+40,H+40);
fire(FL);EM.forEach(function(p){var q=p.l/p.L;dot(gO,p.x,p.y,p.s*2.6,(1-q)*(.55+.45*Math.sin(t*19+p.p)))});
c.globalCompositeOperation='source-over';SM.forEach(function(p){var q=p.l/p.L;dot(sD,p.x,p.y,p.s*(1+q*2.5),.32*(1-q)*Math.min(1,p.l*2))});c.globalAlpha=1;
AS.forEach(function(p){var q=p.l/p.L;c.save();c.translate(p.x,p.y);c.rotate(p.r);c.fillStyle='rgba(26,22,20,'+.75*(1-q)+')';c.fillRect(-p.s,-p.s*.6,p.s*2,p.s*1.2);c.restore()})}}};
SC.dawn=function(ty){
var P={G:['#1b2742','#c9826a','#f4b27a','#ffe9c8',1],R:['#18223d','#d38b4d','#f7c06a','#fff0cc',1.25],H:['#271d42','#c37aa8','#f4a2b9','#ffe6ee',1],N:['#232a33','#8f9196','#c6c1b4','#f2efe6',.5],T:['#1d242c','#7d8a93','#aab4b8','#eef2f2',.45],L:['#24213a','#8e84a8','#c4b4d0','#f5eef9',.55]}[ty]||['#1b2742','#c9826a','#f4b27a','#ffe9c8',1];
var NT=[hx('#03050b'),hx('#0a0e1c'),hx('#161c2d')],DW=[hx(P[0]),hx(P[1]),hx(P[2])],SN=hx(P[3]),I=P[4],HZ=200,SX=118,CC=mx(DW[1],SN,.4),CB=mx(DW[1],[20,18,24],.45),i,d;
var stc=tile(160,24,.025,.3,4,function(v,p,k,i,j){p[k]=CC[0];p[k+1]=CC[1];p[k+2]=CC[2];p[k+3]=cl((v-.52)*3,0,1)*vf(j,24)*255}),
bank=tile(150,20,.04,.22,4,function(v,p,k,i,j){p[k]=CB[0];p[k+1]=CB[1];p[k+2]=CB[2];p[k+3]=cl((v-.4)*2.6,0,1)*Math.pow(Math.sin(PI*(j+.5)/20),.5)*235}),
fog=tile(120,24,.05,.2,3,function(v,p,k,i,j){p[k]=p[k+1]=p[k+2]=235;p[k+3]=cl((v-.35)*2,0,1)*vf(j,24)*255});
var GU=[],o={a:[0,0,0],b:[5,7,11],s:SN,sx:SX,am:.6,sp:.35},SE=sea(HZ,o);for(i=0;i<3;i++)GU.push({x:R(-10,200),y:R(80,150),v:R(6,11),s:R(4,6),p:R(0,TAU)});
var il=mk(680,80),x=il.getContext('2d');x.scale(2,2);ridge(x,10,104,40,13,.06,5);x.fillStyle='#000';x.fill();
return{au:function(){var lo=loopN('lowpass',380,.6,.06),hi=loopN('bandpass',2400,.5,.015),nw=1,b=0;loopN('bandpass',800,.6,.015);
return function(dt){if((nw-=dt)<=0){nw=R(6,9);surge(lo,.055,R(.12,.16));surge(hi,.012,R(.03,.04))}if(!b&&I>=1&&T>2.2){b=1;var tt=now()+.02;bell(1047,tt,.07,6);bell(1568,tt+.5,.05,5)}}},
st:function(dt){GU.forEach(function(g){g.x+=g.v*dt;g.y+=Math.sin(T*.5+g.p)*2*dt;if(g.x>360){g.x=-20;g.y=R(80,150)}})},
dr:function(t){var p=es((t-.2)/3.8),sk=mx(NT[0],DW[0],p),sm=mx(NT[1],DW[1],p),sh=mx(NT[2],DW[2],p),sy=HZ+16-34*eo((t-.4)/5.5),ob;
c.fillStyle=lg(0,0,0,HZ,[0,cs(sk),.6,cs(sm),1,cs(sh)]);c.fillRect(-20,-20,W+40,HZ+20);
sun(SX,sy,I>=1?11:16,SN,(I>=1?.95:.5)*p);
c.globalAlpha=.2+.65*p;ob=-(t*2)%(W*1.6);c.drawImage(stc,ob,62,W*1.6,96);c.drawImage(stc,ob+W*1.6,62,W*1.6,96);
ob=-(t*1.2)%(W*1.5);c.globalAlpha=.75;c.drawImage(bank,ob,HZ-30,W*1.5,30);c.drawImage(bank,ob+W*1.5,HZ-30,W*1.5,30);
c.globalAlpha=.55;c.drawImage(il,0,HZ-40,W,40);c.globalAlpha=1;
o.a=mx(sh,[0,0,0],.25);o.b=mx(sk,[0,0,0],.82);SE(t,p*Math.min(1,I)*.9);
c.globalCompositeOperation='screen';c.globalAlpha=.2*p;ob=-(t*3)%(W*1.5);c.drawImage(fog,ob,HZ-18,W*1.5,36);c.drawImage(fog,ob+W*1.5,HZ-18,W*1.5,36);
c.globalCompositeOperation='source-over';c.globalAlpha=1;GU.forEach(function(g){bird(g.x,g.y,g.s,t,g.p,'rgba(16,18,24,.82)')})}}};
SC.blood=function(ty){
var X5=ty=='S',wall=px(170,150,function(i,j,p,k){var v=fb(i*.04,j*.04,4)*.6+fb(i*.25,j*.03,2)*.25+rnd()*.15;p[k]=22+20*v;p[k+1]=16+13*v;p[k+2]=15+12*v;p[k+3]=255});
var Z=cl(Math.round(K*4)/4,1,2),BW=Math.ceil(W*Z),BH=Math.ceil(H*Z),BC=mk(BW,BH),bx=BC.getContext('2d'),BD=bx.createImageData(BW,BH),O=BD.data,GA=new Float32Array(BW*BH),HA=new Float32Array(BW*BH),KB=.36,KA=.4,i,j,DR=[],DP=null,sp2=null;
function nv(a,b,c){var l=Math.hypot(a,b,c);return[a/l,b/l,c/l]}
var L1=nv(-.8,-.15,.58),H1=nv(L1[0],L1[1],L1[2]+1),L2=nv(-.2,-.8,.56),H2=nv(L2[0],L2[1],L2[2]+1);
function ss(a,b,x){x=(x-a)/(b-a);return x<0?0:x>1?1:x*x*(3-2*x)}
function smax(a,b,k){var h=k-Math.abs(a-b),m=a>b?a:b;return h>0?m+h*h*.25/k:m}
function shade(G,Hh,P,sw,i0,j0,i1,j1,z,ka,hm,sx){for(var j=j0;j<j1;j++)for(var i=i0,q=j*sw+i0,k=q*4;i<i1;i++,q++,k+=4){var g=G[q];if(g<-60||G[q-1]<-1e3||G[q+1]<-1e3||G[q-sw]<-1e3||G[q+sw]<-1e3){P[k+3]=0;continue}
var gx=(G[q+1]-G[q-1])*z*.5,gy=(G[q+sw]-G[q-sw])*z*.5,d=-g/(Math.sqrt(gx*gx+gy*gy)+1e-3),a=.5-d*z,hl=d<=0?hm:d<2.2?hm*(1-d/2.2)*(1-d/2.2):0;a=a<0?0:a>1?1:a;
if(a<=0){P[k]=16;P[k+1]=0;P[k+2]=2;P[k+3]=hl*255;continue}
var hx=(Hh[q+1]-Hh[q-1])*z*.5,hy=(Hh[q+sw]-Hh[q-sw])*z*.5,m=hx*hx+hy*hy;if(m>25){m=5/Math.sqrt(m);hx*=m;hy*=m}
var nz=1/Math.sqrt(1+hx*hx+hy*hy),nx=-hx*nz,ny=-hy*nz,ab=1-Math.exp(-Hh[q]*ka),d1=nx*L1[0]+ny*L1[1]+nz*L1[2],d2=nx*L2[0]+ny*L2[1]+nz*L2[2],lt=.58+.35*(d1>0?d1:0)+(d2>0?.45*d2*d2:0),rm=nx>0?nx*nx*.5*(1-ab*.5):0,tp=ny<0?Math.pow(-ny,1.5)*.75:0,
s1=nx*H1[0]+ny*H1[1]+nz*H1[2],s2=nx*H2[0]+ny*H2[1]+nz*H2[2],sp=0,bs=0,u,cu=ny>0?ny*ny*ab*.5:0,r,gg,b,A;
if(s1>0){u=s1*s1;u*=u;u*=u;u*=u;bs=u*sx}sp=(.95*ss(.962,.986,s1)+.85*ss(.97,.99,s2))*sx;
r=(235-161*ab)*lt+170*cu+210*rm+180*tp+45*bs+255*sp;gg=(28-28*ab)*lt+8*cu+22*rm+14*tp+4*bs+232*sp;b=(32-24*ab)*lt+12*cu+26*rm+18*tp+5*bs+232*sp;A=a+hl*(1-a);
P[k]=(r*a+16*hl*(1-a))/A;P[k+1]=gg*a/A;P[k+2]=(b*a+2*hl*(1-a))/A;P[k+3]=A*255}}
var RV=[],n=X5?9:6,P1=R(0,TAU),P2=R(0,TAU),XR=240+R(-4,6),WV=X5?[6.4,3.4,5.2,3.8,6,4.4,3.2,5.6,4.2]:[7.4,3.8,5.8,3.4,6.8,4.6];
for(i=n-1;i>0;i--){j=Math.floor(rnd()*(i+1));var tm=WV[i];WV[i]=WV[j];WV[j]=tm}
for(i=0;i<n;i++)RV.push({x:14+(224/n)*(i+R(.22,.78)),w:WV[i]*R(.92,1.08),L:R(40,X5?240:210),t0:R(.1,1.6),du:R(2.6,5),p:R(0,TAU),q:R(0,TAU),sag:R(3,6),b:1,bt:1,nd:0,sv:0,off:0,on:0});
function yT(x){return 20+3.6*Math.sin(x*.045+P1)+1.8*Math.sin(x*.11+P2)+4*(fb(x*.03,3.3,3)-.5)}
function yB(x){var s=39+4*(fb(x*.035,8.1,3)-.5);RV.forEach(function(r){var d=(x-r.x)/(r.w*2.6);s+=r.sag*Math.exp(-d*d)});return s}
var BY=new Float32Array(BW),BT=new Float32Array(BW),ya=99,yb=0;
for(i=0;i<BW;i++){var x=(i+.5)/Z,a=yT(x),b=yB(x),t=(b-a)/2,cp=Math.max(0,x-(XR-t));BY[i]=(a+b)/2;BT[i]=t*t-cp*cp;if(a<ya)ya=a;if(b>yb)yb=b}
RV.forEach(function(r){r.y0=yB(r.x)-r.w*1.2;r.j0=cl(Math.round(r.y0*Z-.5),0,BH-1);r.kf=4*r.w*r.w;r.kn=2.6*r.w*r.w;r.CX=new Float32Array(BH);r.WW=new Float32Array(BH);for(var j=0;j<BH;j++){var y=(j+.5)/Z,u=cl((y-r.y0)/r.L,0,1);r.CX[j]=r.x+1.3*Math.sin(y*.03+r.p)*u;r.WW[j]=r.w*(.72+.55*Math.pow(1-u,2.2))*(1+.07*Math.sin(y*.05+r.q)+.04*Math.sin(y*.13+r.p))}
r.xa=r.x-2.4*r.w-6.5;r.xb=r.x+2.4*r.w+6.5;r.pt=[r.y0-r.w-6,r.y0];r.ty=r.y0;r.cx=r.x;r.wt=r.w;r.rb=r.w;r.by=r.y0});
function dg(r,x,y,j){var w,dx,dy,g;
if(y<r.y0){w=r.WW[r.j0];dx=x-r.CX[r.j0];dy=r.y0-y;g=w*w-dx*dx-dy*dy}else if(y<=r.ty){w=r.WW[j];dx=x-r.CX[j];g=w*w-dx*dx}else{w=r.wt;dx=x-r.cx;dy=y-r.ty;g=w*w-dx*dx-dy*dy}
dx=x-r.cx;dy=(y-r.by)*.9;return smax(g,r.rb*r.rb-dx*dx-dy*dy,r.kn)}
function fill(xa,ya,xb,yb){var i0=Math.max(1,Math.floor(xa*Z)),j0=Math.max(1,Math.floor(ya*Z)),i1=Math.min(BW-1,Math.ceil(xb*Z)),j1=Math.min(BH-1,Math.ceil(yb*Z)),C=[],i,j,q,x,y,g,g0,v,n,dy;if(i1<=i0||j1<=j0)return;
RV.forEach(function(r){if(r.on&&r.xa<xb+1&&r.xb>xa-1)C.push(r)});
for(j=j0-1;j<=j1;j++){y=(j+.5)/Z;for(i=i0-1,q=j*BW+i;i<=i1;i++,q++){x=(i+.5)/Z;dy=y-BY[i];g0=KB*(BT[i]-dy*dy);g=g0;for(n=0;n<C.length;n++){v=smax(g0,dg(C[n],x,y,j),C[n].kf);if(v>g)g=v}GA[q]=g;HA[q]=g>0?1.35*Math.pow(g,.4):0}}
shade(GA,HA,O,BW,i0,j0,i1,j1,Z,KA,.3,1);bx.putImageData(BD,0,0,i0,j0,i1-i0,j1-j0)}
fill(0,ya-5,XR+6,yb+6);
var RD=6,SZ=4,DW=(RD*2+4)*SZ,DG=new Float32Array(DW*DW),DH=new Float32Array(DW*DW),DS=mk(DW,DW),dx2=DS.getContext('2d'),di=dx2.createImageData(DW,DW);
for(j=0;j<DW;j++)for(i=0;i<DW;i++){var u=(i+.5)/SZ-RD-2,v=((j+.5)/SZ-RD-2)*.9,g=RD*RD-u*u-v*v;DG[j*DW+i]=g;DH[j*DW+i]=g>0?1.35*Math.pow(g,.4):0}
shade(DG,DH,di.data,DW,1,1,DW-1,DW-1,SZ,KA,0,1);dx2.putImageData(di,0,0);
if(X5){var SG=new Float32Array(BW*BH).fill(-1e4),SH=new Float32Array(BW*BH),sd=bx.createImageData(BW,BH),q0=BW,q1=0,r0=BH,r1=0,ox=R(34,52),oy=R(186,200),a0=-.5;
var blob=function(f,x0,y0,x1,y1){var a=Math.max(1,Math.floor(x0*Z)),b=Math.min(BW-1,Math.ceil(x1*Z)),c0=Math.max(1,Math.floor(y0*Z)),c1=Math.min(BH-1,Math.ceil(y1*Z));q0=Math.min(q0,a);q1=Math.max(q1,b);r0=Math.min(r0,c0);r1=Math.max(r1,c1);for(var j=c0;j<c1;j++)for(var i=a,q=j*BW+i;i<b;i++,q++){var g=f((i+.5)/Z,(j+.5)/Z);if(g>SG[q])SG[q]=g}};
var cap=function(ax,ay,bx2,by,rr){var vx=bx2-ax,vy=by-ay,ll=vx*vx+vy*vy||1;blob(function(x,y){var h=cl(((x-ax)*vx+(y-ay)*vy)/ll,0,1),dx=x-ax-vx*h,dy=y-ay-vy*h;return .5*(rr*rr-dx*dx-dy*dy)},Math.min(ax,bx2)-rr-3,Math.min(ay,by)-rr-3,Math.max(ax,bx2)+rr+3,Math.max(ay,by)+rr+3)};
var spl=function(X,Y,s,ea,a){var ca=Math.cos(a),sa=Math.sin(a),e=s*ea;blob(function(x,y){var dx=x-X,dy=y-Y,p=(dx*ca+dy*sa)/ea,q=dy*ca-dx*sa;return .5*(s*s-p*p-q*q)},X-e-3,Y-e-3,X+e+3,Y+e+3)};
for(i=0;i<130;i++){var u=i<7?R(0,.05):Math.pow(rnd(),.85),a=a0+R(-.18,.18),X=ox+250*u*Math.cos(a0)+R(-1,1)*(4+26*u),Y=oy+250*u*Math.sin(a0)+22*Math.sin(u*3.4)+R(-1,1)*(4+22*u),s=i<7?R(2.4,4):.45+1.6*Math.pow(rnd(),2.2)*(1.35-u),ea=i<7?R(1,1.4):1+R(.1,1.3)*u,ca=Math.cos(a),sa=Math.sin(a);
spl(X,Y,s,ea,a);if(s>.75&&rnd()<.55){var l=s*ea*R(1.5,2.8);cap(X+ca*s*ea*.8,Y+sa*s*ea*.8,X+ca*l,Y+sa*l,s*.3);if(rnd()<.5)spl(X+ca*(l+s*.9),Y+sa*(l+s*.9),s*.34,1.2,a)}
if(s>1.5&&rnd()<.6){var dl=R(5,18)*s/2.5,rr=Math.min(1.1,s*.28);cap(X,Y,X,Y+dl,rr);spl(X,Y+dl,rr*1.55,.9,PI/2)}}
for(i=0;i<BW*BH;i++)if(SG[i]>0)SH[i]=1.35*Math.pow(SG[i],.4);shade(SG,SH,sd.data,BW,Math.max(1,q0),Math.max(1,r0),Math.min(BW-1,q1),Math.min(BH-1,r1),Z,KA*1.5,.22,.08);sp2=mk(BW,BH);sp2.getContext('2d').putImageData(sd,0,0)}
function upd(){RV.forEach(function(r){var a,b,l=r.lr;if(!r.on||l&&Math.abs(r.ty-l[0])<.05&&Math.abs(r.rb-l[1])<.03&&Math.abs(r.off-l[2])<.03)return;r.lr=[r.ty,r.rb,r.off];
a=Math.min(r.ty-r.wt-4,r.by-r.rb*1.7-4);b=r.by+r.rb*1.12+4;fill(r.xa,Math.min(a,r.pt[0]),r.xb,Math.max(b,r.pt[1]));r.pt=[a,b]})}
return{au:function(){var a=hum('sine',55,0,300),b=hum('sine',58.2,0,300),d=hum('triangle',110.4,0,500),w=loopN('bandpass',2600,1.2,0),hb=1,t1=now()+.05;a.gain.setTargetAtTime(.06,t1,1.2);b.gain.setTargetAtTime(.05,t1,1.2);d.gain.setTargetAtTime(.012,t1,2);w.gain.setTargetAtTime(.006,t1,2);
DP=function(){var tt=now()+.38;ping(R(650,800),tt,.16,.14,1,R(1300,1700));ping(R(1900,2300),tt+.01,.04,.05,1)};
return function(dt){if(X5&&T>.8&&(hb-=dt)<=0){hb=1.05;var tt=now()+.02;drum(tt,46,.38,.25);drum(tt+.19,42,.28,.3)}}},
st:function(dt){RV.forEach(function(r){var g=cl((T-r.t0)/r.du,0,1),len=r.L*eo(g)+Math.max(0,T-r.t0-r.du)*.8,j,e;
r.on=T>r.t0?1:0;r.ty=r.y0+len;j=cl(Math.round(r.ty*Z-.5),0,BH-1);r.cx=r.CX[j];r.wt=r.WW[j];r.b+=(r.bt-r.b)*Math.min(1,dt*3);r.bt+=(1.25-r.bt)*Math.min(1,dt*.18);
if(g>=1&&!r.nd)r.nd=T+R(.6,2.4);
if(r.nd&&T>=r.nd){r.sv+=dt;e=r.sv/.55;r.off=(r.rb+r.wt)*1.35*e*e;if(r.off>r.wt+r.rb+1.5){DR.push({x:r.cx,y:r.by,v:(r.rb+r.wt)*4.9*e,r:r.rb});r.sv=0;r.off=0;r.b=.35;r.bt=.6;r.nd=T+R(2.2,4.4);if(SN&&DP)DP()}}
r.rb=r.wt*(.95+.7*r.b);r.by=r.ty+r.rb*.2+r.off});
for(var i=DR.length-1;i>=0;i--){var d=DR[i];d.v+=500*dt;d.y+=d.v*dt;if(d.y>H+30)DR.splice(i,1)}},
dr:function(t){upd();c.drawImage(wall,-8,-8,W+16,H+16);
c.globalCompositeOperation='lighter';c.globalAlpha=1;c.fillStyle=rg(90,30,0,270,[0,'rgba(150,160,175,.09)',1,'rgba(0,0,0,0)']);c.fillRect(-20,-20,W+40,H+40);c.globalCompositeOperation='source-over';
if(sp2){c.globalAlpha=cl(t*3,0,1);c.drawImage(sp2,0,0,BW/Z,BH/Z);c.globalAlpha=1}
c.drawImage(BC,0,0,BW/Z,BH/Z);
DR.forEach(function(d){var s=d.r/RD,e=1+Math.min(.7,d.v/450),h=(RD+2)*s;c.drawImage(DS,d.x-h,d.y-h*e,h*2,h*2*e)});
if(X5){c.fillStyle='rgba(95,0,0,'+(.1+.05*Math.sin(t*2.4))+')';c.fillRect(-20,-20,W+40,H+40)}}}};
var W=340,H=300,PI=Math.PI,TAU=PI*2,dr=root.querySelector('.dz-b'),cv=root.querySelector('canvas'),c=cv.getContext('2d'),E={};
['tl','no','sl','sb','ln','sd'].forEach(function(k){E[k]=root.querySelector('.dz-'+k)});
var S=1,K=1,DPR=Math.min(window.devicePixelRatio||1,2),T=0,tw=0,tt=0;
function fit(){var hh=root.clientHeight||300,w=Math.max(60,Math.min(root.clientWidth||340,hh*W/H));dr.style.width=w+'px';S=w/W;K=S*DPR;dr.style.height=(w*H/W)+'px';cv.width=Math.round(w*DPR);cv.height=Math.round(w*H/W*DPR);dr.style.setProperty('--s',S.toFixed(4))}
var sd=11;function rnd(){sd=sd+0x6D2B79F5|0;var t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}
function R(a,b){return a+(b-a)*rnd()}
var NP=new Float32Array(4096);for(var i=0;i<4096;i++)NP[i]=rnd();
function hs(a,b){return NP[(Math.imul(a,73856093)^Math.imul(b,19349663))&4095]}
function vn(x,y){var i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);var a=hs(i,j),b=hs(i+1,j),d=hs(i,j+1),e=hs(i+1,j+1);return a+(b-a)*u+(d-a)*v+(a-b-d+e)*u*v}
function fb(x,y,o){var s=0,m=.5,n=0;o=o||4;for(var k=0;k<o;k++){s+=m*vn(x,y);n+=m;x=x*2.03+17.1;y=y*2.03+9.3;m*=.5}return s/n}
function cl(v,a,b){return v<a?a:v>b?b:v}
function eo(v){v=cl(v,0,1);return 1-(1-v)*(1-v)*(1-v)}
function es(v){v=cl(v,0,1);return v*v*(3-2*v)}
function vf(j,h){return Math.pow(Math.sin(PI*(j+.5)/h),.7)}
function mk(w,h){var e=document.createElement('canvas');e.width=w;e.height=h;return e}
function px(w,h,f){var e=mk(w,h),x=e.getContext('2d'),d=x.createImageData(w,h),p=d.data;for(var j=0,k=0;j<h;j++)for(var i=0;i<w;i++,k+=4)f(i,j,p,k);x.putImageData(d,0,0);return e}
function tile(w,h,sx,sy,o,f){return px(w,h,function(i,j,p,k){var t=i/w,v=fb(i*sx,j*sy,o)*(1-t)+fb((i-w)*sx,j*sy,o)*t;v=.5+(v-.5)/Math.sqrt((1-t)*(1-t)+t*t);f(v,p,k,i,j)})}
function rgba(r,g,b,a){return'rgba('+(r|0)+','+(g|0)+','+(b|0)+','+a+')'}
function hx(s){return[parseInt(s.substr(1,2),16),parseInt(s.substr(3,2),16),parseInt(s.substr(5,2),16)]}
function mx(a,b,q){return[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q,a[2]+(b[2]-a[2])*q]}
function cs(a,al){return rgba(a[0],a[1],a[2],al==null?1:al)}
function gs(g,s){for(var i=0;i<s.length;i+=2)g.addColorStop(s[i],s[i+1]);return g}
function lg(x0,y0,x1,y1,s,x){return gs((x||c).createLinearGradient(x0,y0,x1,y1),s)}
function rg(X,Y,r0,r1,s,x){return gs((x||c).createRadialGradient(X,Y,r0,X,Y,r1),s)}
function sp(r,g,b){var e=mk(64,64),x=e.getContext('2d');x.fillStyle=rg(32,32,0,32,[0,rgba(r,g,b,1),.22,rgba(r,g,b,.5),.55,rgba(r,g,b,.12),1,rgba(r,g,b,0)],x);x.fillRect(0,0,64,64);return e}
function smk(r,g,b){return px(64,64,function(i,j,p,k){var d=Math.hypot(i-31.5,j-31.5)/32,a=cl(1-d,0,1);a=a*a*(.45+.75*fb(i*.08+r,j*.08,3));p[k]=r;p[k+1]=g;p[k+2]=b;p[k+3]=cl(a,0,1)*255})}
var gW=sp(255,250,240),gY=sp(255,222,150),gO=sp(255,138,40),gR=sp(205,52,20),sL=smk(225,225,228),sD=smk(38,36,35);
function dot(s,x,y,r,a){c.globalAlpha=a>1?1:a<0?0:a;c.drawImage(s,x-r,y-r,r*2,r*2)}
function pu(a,dt,f){for(var i=a.length-1;i>=0;i--){var p=a[i];p.l+=dt;if(p.l>=p.L){a[i]=a[a.length-1];a.pop();continue}if(f)f(p,dt);p.x+=p.vx*dt;p.y+=p.vy*dt}}
function em(o,r,dt,f){o.a=(o.a||0)+r*dt;while(o.a>=1){o.a--;f()}}
function fire(a){for(var i=0;i<a.length;i++){var p=a[i],q=p.l/p.L;dot(q<.22?gY:q<.55?gO:gR,p.x,p.y,p.s*(1-q*.55),(1-q)*(q<.1?q*10:1)*.55)}}
function bird(x,y,s,t,p,col){var g=.2+.8*Math.pow(Math.max(0,Math.sin(t*.55+p)),3),u=Math.sin(t*9+p)*g*.55,k;c.save();c.translate(x,y);c.rotate(Math.sin(t*.4+p)*.1);c.fillStyle=col;c.beginPath();for(k=-1;k<=1;k+=2){c.moveTo(k*s*.07,-s*.03);c.quadraticCurveTo(k*s*.42,-s*.33-u*s*.35,k*s,-u*s*.62+s*.12);c.quadraticCurveTo(k*s*.47,-s*.05-u*s*.18,k*s*.07,s*.05)}c.fill();c.beginPath();c.ellipse(0,s*.01,s*.15,s*.06,0,0,TAU);c.fill();c.restore()}
function hg(X,x0,x1,hm,f,o){var u=(X-x0)/(x1-x0);return u<=0||u>=1?0:Math.pow(Math.sin(PI*u),.55)*hm*(.45+.55*fb(X*f+o,o,4))}
function ridge(x,x0,x1,b,hm,f,o){x.beginPath();x.moveTo(x0,b);for(var X=x0;X<=x1;X+=.5)x.lineTo(X,b-hg(X,x0,x1,hm,f,o));x.lineTo(x1,b);x.closePath()}
function sun(x,y,r,col,a){c.globalCompositeOperation='lighter';c.globalAlpha=1;c.fillStyle=rg(x,y,0,r*10,[0,cs(col,.2*a),.3,cs(col,.07*a),1,cs(col,0)]);c.fillRect(-20,-20,W+40,H+40);c.fillStyle=rg(x,y,0,r*2.4,[0,cs(col,a),.35,cs(col,.75*a),.6,cs(col,.22*a),1,cs(col,0)]);c.fillRect(x-r*3,y-r*3,r*6,r*6);c.globalCompositeOperation='source-over'}
function sea(HZ,o){var w=170,h=Math.ceil((H-HZ)/2)+2,e=mk(w,h),x=e.getContext('2d'),id=x.createImageData(w,h),d=id.data;
return function(t,si,fl,sx){var A=o.a,B=o.b,Sn=o.s,am=o.am,sp=o.sp,fm=o.fm||0,sw=o.sw||0,i,j,k=0;sx=(sx==null?o.sx:sx)/2;fl=fl||0;
for(j=0;j<h;j++){var v=(j+.5)/h,z=1/(v+.04),q=Math.pow(v,.6),r0=A[0]+(B[0]-A[0])*q,g0=A[1]+(B[1]-A[1])*q,b0=A[2]+(B[2]-A[2])*q,a=am*(.35+.65*Math.sqrt(v)),wd=2.5+40*v,sv=Math.sqrt(v);
for(i=0;i<w;i++,k+=4){var X=(i-w/2)/w*z*1.3,n=fb(X*1.1+t*sp*.15,z*2.4+t*sp,2),s=1+(n-.5)*a,ds=(i-sx)/wd,g,f;if(sw)s+=sw*Math.sin(z*1.3+t*1.7+X*.25+n*2)*sv;
g=si*Math.exp(-ds*ds)*(n>.5?Math.pow((n-.5)*2,2.5):0)*1.8;f=(fm&&n>.66?(n-.66)*3*fm*sv:0)+fl*.12;
d[k]=r0*s+Sn[0]*g+(235-r0)*f;d[k+1]=g0*s+Sn[1]*g+(240-g0)*f;d[k+2]=b0*s+Sn[2]*g+(245-b0)*f;d[k+3]=255}}
x.putImageData(id,0,0);c.drawImage(e,-3,HZ-1,W+6,h*2)}}
var AC=null,OUT=null,REV=null,NB=null,SN=0,SR=[],AU=null;
function now(){return AC.currentTime}
function aon(){var A=window.AudioContext||window.webkitAudioContext,i,k,d,L;if(!A)return 0;if(!AC){AC=new A();try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}var cp=AC.createDynamicsCompressor();cp.threshold.value=-12;cp.ratio.value=8;cp.connect(AC.destination);OUT=AC.createGain();OUT.gain.value=0;OUT.connect(cp);
L=AC.sampleRate*2;NB=AC.createBuffer(1,L,AC.sampleRate);d=NB.getChannelData(0);for(i=0;i<L;i++)d[i]=Math.random()*2-1;L=AC.sampleRate*2.6|0;var ir=AC.createBuffer(2,L,AC.sampleRate);for(k=0;k<2;k++){d=ir.getChannelData(k);for(i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2.6)}REV=AC.createConvolver();REV.buffer=ir;var w=AC.createGain();w.gain.value=.45;REV.connect(w);w.connect(OUT)}AC.resume();return 1}
function kill(){if(!AC)return;var t=now();SR.forEach(function(s){try{s.stop(t+.06)}catch(e){}});SR=[];OUT.gain.cancelScheduledValues(t);OUT.gain.setTargetAtTime(0,t,.02)}
function loopN(ty,f,q,g){var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),n=AC.createGain();s.buffer=NB;s.loop=true;s.playbackRate.value=.9+Math.random()*.2;fl.type=ty;fl.frequency.value=f;fl.Q.value=q;n.gain.value=g;s.connect(fl);fl.connect(n);n.connect(OUT);s.start(0,Math.random()*2);SR.push(s);n.fl=fl;return n}
function hum(ty,f,g,lp){var o=AC.createOscillator(),fl=AC.createBiquadFilter(),n=AC.createGain();o.type=ty;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=lp||800;n.gain.value=g;o.connect(fl);fl.connect(n);n.connect(OUT);o.start();SR.push(o);return n}
function ping(f,t0,g,d,wet,f2){var o=AC.createOscillator(),n=AC.createGain();o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+.035);n.gain.setValueAtTime(0,t0);n.gain.linearRampToValueAtTime(g,t0+.004);n.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(n);n.connect(OUT);if(wet)n.connect(REV);o.start(t0);o.stop(t0+d+.05)}
function bell(f,t0,g,d){[[1,1,1],[1.004,.7,.85],[2.76,.4,.5],[5.4,.2,.3],[8.93,.08,.16]].forEach(function(p){ping(f*p[0],t0,g*p[1],d*p[2],1)})}
function hit(t0,f,q,g,d,ty,f2){var s=AC.createBufferSource(),fl=AC.createBiquadFilter(),n=AC.createGain();s.buffer=NB;fl.type=ty||'bandpass';fl.frequency.setValueAtTime(f,t0);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t0+d);fl.Q.value=q;n.gain.setValueAtTime(.0001,t0);n.gain.exponentialRampToValueAtTime(g,t0+.004);n.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(fl);fl.connect(n);n.connect(OUT);n.connect(REV);s.start(t0,Math.random()*1.8);s.stop(t0+d+.05)}
function drum(t0,f,g,d){var o=AC.createOscillator(),n=AC.createGain();o.frequency.setValueAtTime(f*2.2,t0);o.frequency.exponentialRampToValueAtTime(f,t0+.07);n.gain.setValueAtTime(.0001,t0);n.gain.exponentialRampToValueAtTime(g,t0+.006);n.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(n);n.connect(OUT);n.connect(REV);o.start(t0);o.stop(t0+d+.05)}
function surge(n,lo,hi){var t=now()+.02;n.gain.cancelScheduledValues(t);n.gain.setTargetAtTime(hi,t,.8);n.gain.setTargetAtTime(lo,t+2,1.8)}
SC.none=function(){return{st:function(){},dr:function(){c.fillStyle=lg(0,0,0,H,[0,'#0c0d10',1,'#1a1310']);c.fillRect(-20,-20,W+40,H+40)}}};
function make(){sd=101;var k=DOOR.k,e=k.charAt(1),f=SC[k];if(!f&&k.charAt(0)=='e')f=e=='B'||e=='S'?SC.blood:SC.dawn;if(typeof f!='function')f=SC.none;return f(e)}
var VG=rg(170,150,70,250,[0,'rgba(0,0,0,0)',1,'rgba(0,0,0,.62)']),RS=lg(180,0,340,0,[0,'rgba(0,0,0,0)',1,'rgba(0,0,0,.5)']),BS=lg(0,232,0,300,[0,'rgba(0,0,0,0)',1,'rgba(0,0,0,.55)']),GP=c.createPattern(px(128,128,function(i,j,p,k){var v=rnd()*255;p[k]=p[k+1]=p[k+2]=v;p[k+3]=255}),'repeat'),scr=0;
function post(){c.setTransform(K,0,0,K,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;
c.fillStyle=VG;c.fillRect(0,0,W,H);c.fillStyle=RS;c.fillRect(180,0,160,H);c.fillStyle=BS;c.fillRect(0,232,W,68);
c.fillStyle='rgba(0,0,0,'+(rnd()*.035).toFixed(3)+')';c.fillRect(0,0,W,H);
if(!scr&&rnd()<.008)scr=[R(10,330),R(2,4)|0];if(scr){c.fillStyle='rgba(255,246,230,.09)';c.fillRect(scr[0],0,.6,H);if(--scr[1]<=0)scr=0}
c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='overlay';c.globalAlpha=.1;c.translate(-(rnd()*128|0),-(rnd()*128|0));c.fillStyle=GP;c.fillRect(0,0,cv.width+128,cv.height+128);
c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1}
var SCN=null,acc=0,last=0,run=0,vis=1,raf=0,RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function draw(){var z=1.025+.035*es(T/11),q=SCN.cam?SCN.cam(T):[0,0],k=K*z;c.setTransform(k,0,0,k,K*(170*(1-z)+q[0]),K*(150*(1-z)+q[1]));c.globalCompositeOperation='source-over';c.globalAlpha=1;SCN.dr(T);post()}
function loop(ms){raf=0;if(!run||!vis)return;var dt=Math.min(.1,(ms-last)/1000),n=0;last=ms;acc+=dt;while(acc>=1/60&&n<6){SCN.st(1/60);if(AU)AU(1/60);T+=1/60;acc-=1/60;n++}if(n>=6)acc=0;draw();raf=requestAnimationFrame(loop)}
function start(){if(!raf){last=performance.now();raf=requestAnimationFrame(loop)}}
var sm=px(48,48,function(i,j,p,k){var v=fb(i*.18,j*.18,3),a=cl(.5+(v-.5)*2.2,0,1)*.7+.3;if(rnd()<.05)a*=.4;p[k]=p[k+1]=p[k+2]=0;p[k+3]=a*255}).toDataURL();
E.sl.style.webkitMaskImage=E.sl.style.maskImage='url('+sm+')';E.sl.style.webkitMaskSize=E.sl.style.maskSize='100% 100%';
function title(){var D=DOOR,ch=Array.from(D.ti),fs=ch.length>6?23:ch.length>4?27:ch.length>2?31:34,h,y,s,k=0;
root.setAttribute('aria-label',D.no+'「'+D.ti+'」'+(D.sb?'　'+D.sb:''));
E.no.textContent=D.no;E.tl.style.fontSize='calc(var(--s) * '+fs+'px)';E.tl.innerHTML=ch.map(function(a,i){return'<span style="animation-delay:'+(1+i*.22).toFixed(2)+'s">'+a+'</span>'}).join('');
h=E.tl.offsetHeight/S;y=Math.min(20+h+12,236);E.sl.textContent=D.se||'';E.sl.style.display=D.se?'':'none';E.sl.style.top='calc(var(--s) * '+y.toFixed(1)+'px)';E.sl.style.right='calc(var(--s) * '+(15+fs/2)+'px)';E.sl.style.animationDelay=(1.25+ch.length*.22).toFixed(2)+'s';
E.ln.style.right='calc(var(--s) * '+(38+fs)+'px)';E.ln.style.top='calc(var(--s) * 18px)';E.ln.style.height='calc(var(--s) * '+Math.min(h+44,250).toFixed(1)+'px)';
['no','tl','sl','ln'].forEach(function(n){E[n].classList.remove('go');void E[n].offsetWidth;E[n].classList.add('go')});
clearInterval(tw);clearTimeout(tt);E.sb.textContent='';s=Array.from(D.sb||'');tt=setTimeout(function(){tw=setInterval(function(){if(k>=s.length){clearInterval(tw);return}E.sb.textContent+=s[k++]},75)},2400)}
function fonts(t){if(DOOR.k!='jo')SC.tx='';var l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Zen+Antique&family=Shippori+Mincho+B1:wght@500&family=Klee+One&display=swap&text='+encodeURIComponent(Array.from(new Set(Array.from(t+(SC.tx||'')+'〆'))).join(''));document.head.appendChild(l)}
function ic(){root.querySelector('.dz-sw').setAttribute('d',SN?'M15.5 9.5a3.5 3.5 0 0 1 0 5M18 7a7 7 0 0 1 0 10':'M16 9.5l5 5M21 9.5l-5 5');E.sd.setAttribute('aria-label',SN?'音を止める':'音を出す');E.sd.setAttribute('aria-pressed',SN?'true':'false')}
function play(){fit();T=0;acc=0;kill();AU=null;SCN=make();title();if(SN&&AC){OUT.gain.setTargetAtTime(1.4,now()+.08,.4);if(SCN.au)AU=SCN.au()}if(RM){for(var i=0;i<360;i++){SCN.st(1/60);T+=1/60}draw();return}run=1;start()}
root.addEventListener('click',function(){if(o.onTap&&performance.now()-t0>1100)o.onTap()});E.sd.addEventListener('click',function(e){e.stopPropagation();SN=SN?0:aon();ic();if(SN)play();else kill()});var rz=function(){fit();if(SCN)draw()};window.addEventListener('resize',rz);
var IO=null;if('IntersectionObserver' in window)(IO=new IntersectionObserver(function(es){vis=es[0].isIntersecting?1:0;if(vis&&run)start();if(AC&&SN){if(vis)AC.resume();else AC.suspend()}})).observe(root);
fonts(DOOR.no+DOOR.ti+(DOOR.sb||'')+(DOOR.se||''));if(o.sound){SN=aon();ic()}play();var t0=performance.now();
return{el:root,sound:function(){return SN},stop:function(){run=0;if(raf)cancelAnimationFrame(raf);raf=0;clearInterval(tw);clearTimeout(tt);kill();if(AC){try{AC.close()}catch(e){}AC=null}window.removeEventListener('resize',rz);if(IO)IO.disconnect();if(root.parentNode)root.parentNode.removeChild(root)},refit:rz};

};
})();
