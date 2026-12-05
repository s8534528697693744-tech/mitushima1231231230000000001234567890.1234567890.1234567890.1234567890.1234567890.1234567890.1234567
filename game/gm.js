(function(){
"use strict";
const CS0=document.currentScript;
const getD=()=>{if(window.MZ)return window.MZ;for(const e of document.querySelectorAll("script")){const t=e.textContent||"",i=t.indexOf("MZ=");if(i<0||e.src)continue;try{return JSON.parse(t.slice(i+3).trim().replace(/;\s*$/,""))}catch(x){}}return null};
let tries=0;
const boot=()=>{const R=document.getElementById("gm");if(!R)return tries++>200;if(R.dataset.on)return true;const D=getD();if(!D)return tries++>200&&(R.textContent="画面のデータを読み込めませんでした。",true);R.dataset.on="1";main(R,D);return true};
if(!boot()){const iv=setInterval(()=>{if(boot())clearInterval(iv)},40)}
function main(R,D){
const CS=CS0||document.querySelector('script[src*="/game/gm.js"]'),SB=window.MZB||(CS&&CS.src?CS.src.replace(/game\/gm\.js[^/]*$/,""):"https://cdn.jsdelivr.net/gh/s8534528697693744-tech/mitushima1231231230000000001234567890.1234567890.1234567890.1234567890.1234567890.1234567890.1234567@images/");
const RM=matchMedia("(prefers-reduced-motion: reduce)").matches,$=id=>document.getElementById(id);
const CSS=`.gm{font-size:14px;line-height:1.7;--gmf:'Shippori Mincho B1','Hiragino Mincho ProN','Yu Mincho','YuMincho','Noto Serif JP','Noto Serif CJK JP',serif}
.gm [hidden]{display:none!important}
.gm .fr{position:relative;width:100%;max-width:720px;margin:0 auto 10px;aspect-ratio:3/2;font-size:15px;border-radius:12px;overflow:hidden;background:#1e1b18;cursor:pointer;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none}
.gm .fr>*{position:absolute}
.gm .bg{inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .7s}
.gm .bg.on{opacity:1}
.gm .tn,.gm .fi,.gm .tc,.gm .fx{inset:0;width:100%;height:100%;pointer-events:none}
.gm .fi{background:radial-gradient(ellipse at 50% 115%,rgba(255,120,40,.62),rgba(255,70,20,.2) 55%,rgba(0,0,0,0) 80%);mix-blend-mode:screen;animation:gmfl 1.7s ease-in-out infinite}
.gm .tc img{position:absolute;bottom:-6%;height:94%;transform:translateX(-50%);transform-origin:50% 30%;transition:filter .35s,left .75s cubic-bezier(.2,.8,.2,1),transform .75s cubic-bezier(.2,.8,.2,1),opacity .45s}
.gm .tc img.up{left:var(--il,50%)!important;transform:translateX(-50%) scale(1.07);filter:none!important}
.gm .tc img.dim{opacity:0}
.gm .ir{inset:0;pointer-events:none;background:#000;opacity:0;transition:opacity .45s}
.gm .ir.on{opacity:1}
.gm .ir i{display:none}
.gm .fr.ino .hud{opacity:0;transition:opacity .3s}
.gm .in{inset:0;pointer-events:none;overflow:hidden}
.gm #gtt{inset:0;z-index:6;background:#0b0a0a;cursor:default}
.gm .in canvas{position:absolute}
.gm .in .nw{position:absolute;writing-mode:vertical-rl;font-family:'MZ Intro','MZ Kouzan',var(--gmf);color:#fff;mix-blend-mode:difference;line-height:1.04;white-space:nowrap;clip-path:inset(0 0 100% 0);opacity:0;transition:clip-path 1.05s cubic-bezier(.5,.05,.3,1) .55s,opacity .1s .55s}
.gm .in .nw i{display:inline-block;height:.3em;width:1px}
.gm .in .ks,.gm .in .yr{position:absolute;writing-mode:vertical-rl;white-space:nowrap;font-family:var(--gmf);font-weight:500;color:#fff;mix-blend-mode:difference;opacity:0;transition:opacity .7s 1.15s}
.gm .in .ks{letter-spacing:.26em;line-height:1}
.gm .in .yr{letter-spacing:.38em;line-height:1;transition-delay:1.35s}
.gm .in .sl{position:absolute;display:flex;align-items:center;justify-content:center;font-family:'MZ Intro','MZ Kouzan',var(--gmf);background:#b3322a;color:#f8e9df;border-radius:2px;opacity:0;transform:rotate(-5deg) scale(1.9);transition:opacity .15s 1.6s,transform .38s cubic-bezier(.3,1.5,.5,1) 1.6s}
.gm .in .tp{position:absolute;right:14px;bottom:10px;font-size:11px;letter-spacing:.1em;color:rgba(238,231,220,.75);mix-blend-mode:difference;opacity:0;transition:opacity .5s}
.gm .in.on .nw{clip-path:inset(0 0 -12% 0);opacity:1}.gm .in.on .ks,.gm .in.on .yr{opacity:1}.gm .in.on .sl{opacity:.96;transform:rotate(-5deg) scale(1)}
.gm .in.tap .tp{opacity:1}
.gm .in.out{opacity:0;transition:opacity .35s}
.gm .mw.hid{opacity:0;pointer-events:none}
.gm .mw{transition:opacity .3s}
.gm .iq{left:10px;top:46px;padding:4px 12px;line-height:1.7;border-radius:6px;background:rgba(16,12,10,.82);color:#e9dccb;font-size:11px;font-family:var(--gmf);opacity:0;transform:translateX(-8px);transition:opacity .4s,transform .4s;pointer-events:none}
.gm .iq.on{opacity:1;transform:none}
.gm .iq b{font-weight:400;margin-left:.6em;font-size:1.45em;color:#f6efe3;font-family:'MZ Intro','MZ Kouzan',var(--gmf)}
.gm .hud{left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:flex-start;gap:8px;padding:6px 8px;pointer-events:none}
.gm .hl{background:rgba(16,12,10,.6);color:#f3ece0;border-radius:8px;padding:3px 9px;font-size:11px;line-height:1.45}
.gm .hl b{font-weight:500;margin-right:.6em}.gm .hl span{display:block}
.gm .hr{display:flex;gap:3px;align-items:center;background:rgba(16,12,10,.6);color:#f3ece0;border-radius:8px;padding:4px 8px;font-size:11px}
.gm .hr u{display:block;width:8px;height:5px;border-radius:2px;background:rgba(255,255,255,.25);text-decoration:none}
.gm .mw{left:8px;right:8px;bottom:8px;padding:.95em .9em .55em;border-radius:9px;background:rgba(20,15,12,.86);color:#f4ede1;font-family:var(--gmf);font-size:1em;line-height:1.6}
.gm .tx{height:4.8em;overflow:hidden;white-space:pre-wrap;word-break:break-all}
.gm .nm{position:absolute;left:10px;top:-11px;padding:1px 11px;border-radius:6px;background:#8a2f25;color:#fbefe6;font-size:12px;line-height:1.6;font-family:var(--font-sans,sans-serif)}
.gm .nx{position:absolute;right:12px;bottom:7px;width:0;height:0;border:5px solid transparent;border-top:7px solid #e9d8c0;animation:gmnx 1s ease-in-out infinite}
.gm .mc{position:absolute;right:8px;top:-12px;display:flex;gap:6px}
.gm .mc button{font-size:11px;line-height:1.6;padding:0 10px;border-radius:6px;background:rgba(20,15,12,.9);color:#e9dccb;border:0.5px solid rgba(255,255,255,.28);font-family:var(--font-sans,sans-serif)}
.gm .mc button.on{background:#8a2f25;color:#fff;border-color:#8a2f25}
.gm .fr.w4:after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 26px 6px rgba(226,75,74,.38);animation:gmbr 3.4s ease-in-out infinite}
.gm .fr.w5:after{box-shadow:inset 0 0 34px 10px rgba(226,75,74,.5);animation-duration:2.2s}
.gm .ch2 .sm{display:grid;grid-template-columns:auto minmax(0,1fr);gap:3px 10px;font-size:13px;line-height:1.6;margin-bottom:10px}.gm .ch2 .k{color:var(--text-secondary);white-space:nowrap}
.gm .ch2 button{display:block;width:100%;text-align:left;margin-bottom:6px;padding:10px 12px;font-size:14px;line-height:1.5}.gm .ch2 .rp{width:auto;text-align:center;font-size:12px;padding:5px 12px;margin:2px auto 0;color:var(--text-secondary)}
.gm .stg{position:relative}.gm .rot{position:relative}
.gm.yk .rot{position:absolute;top:0;left:0;transform-origin:0 0}
.gm.yk .fr{max-width:none!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;margin:0!important;border-radius:0}
.gm .hrr{display:flex;gap:6px;align-items:flex-start}
.gm .hm{display:flex;pointer-events:auto;align-items:center;justify-content:center;width:32px;height:26px;padding:0;border-radius:8px;background:rgba(16,12,10,.6);color:#f3ece0;border:0.5px solid rgba(255,255,255,.25);font-size:16px}
.gm .ov{inset:0;display:flex;justify-content:center;align-items:flex-start;padding:10px;background:rgba(10,8,7,.62);cursor:default;overflow:auto}
.gm .ov{z-index:6}.gm .fr.cz .mw,.gm .fr.cz .nx{opacity:0;pointer-events:none}.gm .mw{transition:opacity .3s}.gm .kp .dz-tp{display:none}
.gm .ov.ve{align-items:safe center;background:rgba(10,8,7,.42);padding:8px 12px}
.gm .ce{width:100%;max-width:560px;display:flex;flex-direction:column;gap:.5em;margin:auto 0}
.gm .ce .cs{display:grid;grid-template-columns:auto minmax(0,1fr);gap:1px .8em;background:rgba(20,15,12,.74);color:#e9dccb;border-radius:8px;padding:.45em .8em;font-size:.78em;line-height:1.55;font-family:var(--font-sans,sans-serif)}
.gm .ce .cs .k{color:#bfae98;white-space:nowrap}
.gm .ce .cb{display:flex;flex-direction:column;gap:.45em}
.gm .ce .cb button{display:block;width:100%;min-height:0;margin:0;padding:.55em 1em;border-radius:8px;background:rgba(20,15,12,.84);color:#f4ede1;border:0.5px solid rgba(233,216,192,.42);font-family:var(--gmf);font-size:1em;line-height:1.45;text-align:center;cursor:pointer}
.gm .ce .cb button:hover{border-color:#e9d8c0;background:rgba(60,30,24,.9)}
.gm .ce .cf{display:flex;justify-content:center;gap:.6em}
.gm .ce .cf button{min-height:0;margin:0;font-size:.74em;line-height:1.5;padding:.2em .9em;border-radius:6px;background:rgba(20,15,12,.7);color:#d9cbb8;border:0.5px solid rgba(255,255,255,.22);font-family:var(--font-sans,sans-serif)}
.gm .dkn{inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none}
.gm .ov .box{background:var(--surface-2);color:var(--text-primary);border-radius:12px;padding:12px 14px;width:100%;max-width:680px;font-size:14px;line-height:1.7;font-family:var(--font-sans,sans-serif)}
.gm .ov .tb button{font-size:12px;padding:5px 9px}.gm .ov .sb2{font-size:12px;padding:4px 10px;white-space:nowrap}
.gm .mb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;max-width:720px;margin:0 auto 10px}
.gm .mb button,.gm .mb a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:6px 0;font-size:12px;white-space:nowrap;color:var(--text-primary);text-decoration:none}
.gm .mb a{border:0.5px solid var(--border-strong);border-radius:var(--radius)}
.gm .mb i{font-size:18px}.gm .mb button.on{background:var(--fill-ghost-selected)}
.gm #gpn{max-width:720px;margin:0 auto}.gm .co{max-width:720px;margin:0 auto 10px}
.gm .card{background:var(--surface-2);border:0.5px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:10px}
.gm .sec{font-size:12px;color:var(--text-secondary);margin-bottom:4px}
.gm .tb{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.gm .tb button{font-size:13px;padding:6px 10px;white-space:nowrap}
.gm button.on{background:var(--fill-ghost-selected)}
.gm .row{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
.gm .li{padding:8px 0;border-top:0.5px solid var(--border)}.gm .li:first-child,.gm .sec+.li{border-top:0}
.gm [data-k],.gm [data-c],.gm [data-p],.gm [data-e]{cursor:pointer}
.gm .s{font-size:13px;color:var(--text-secondary)}
.gm .new,.gm .tag{font-size:11px;padding:1px 6px;border-radius:var(--radius);white-space:nowrap;display:inline-block}
.gm .new{background:var(--bg-accent);color:var(--text-accent);margin-right:6px}.gm .tag{background:var(--bg-warning);color:var(--text-warning);margin-left:6px}
.gm .paper{writing-mode:vertical-rl;border-radius:4px}.gm .paper p{margin:0}
.gm .bar{position:relative;z-index:0;height:6px;border-radius:3px;background:var(--bg-neutral);margin:4px 0 6px;overflow:hidden}
.gm .bar span{position:relative;z-index:1;display:block;height:100%;border-radius:3px;background:#D4537E}
.gm .bar b{position:absolute;top:0;height:100%;border-radius:3px;animation:gmhp 4.5s infinite}
.gm .df{display:inline-block;padding:0 6px;border-radius:var(--radius)}
.gm .lg{font-family:var(--gmf);font-size:14px;line-height:1.8}.gm .lg div{padding:6px 0;border-top:0.5px solid var(--border)}.gm .lg div:first-child{border-top:0}.gm .lg b{display:block;font-family:var(--font-sans,sans-serif);font-size:12px;font-weight:500;color:var(--text-secondary)}
.gm .tl{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));position:relative;margin:4px 0 8px;text-align:center;font-size:12px;line-height:1.4;color:var(--text-secondary)}
.gm .tl:before,.gm .tl:after{content:"";position:absolute;left:12.5%;right:12.5%;top:24px;height:1px;background:var(--border-strong)}
.gm .tl:after{right:auto;width:calc(var(--k)*25%);background:var(--text-muted)}
.gm .tl u{display:block;height:18px;line-height:18px;text-decoration:none}
.gm .tl b{display:block;box-sizing:border-box;position:relative;z-index:1;width:9px;height:9px;margin:2px auto 4px;border-radius:50%;border:1px solid var(--border-stronger);background:var(--surface-2)}
.gm .tl .p{color:var(--text-muted)}.gm .tl .p b{background:var(--text-muted);border-color:var(--text-muted)}
.gm .tl .n{color:var(--text-primary);font-weight:500}.gm .tl .n b{width:13px;height:13px;margin:0 auto 2px;background:var(--fill-accent);border:2px solid var(--surface-2);box-shadow:0 0 0 1px var(--fill-accent)}
.gm .tl i{font-size:15px}.gm .tl em{display:block;font-style:normal;font-size:11px;color:var(--text-warning)}
.gm .ov.su{background:radial-gradient(ellipse at 50% 125%,rgba(130,30,18,.32),rgba(0,0,0,0) 62%),rgba(8,6,5,.76)}
.gm .fr.sz .hud{opacity:0;pointer-events:none}
.gm .hud{transition:opacity .3s}
.gm .sq.op{animation:gmop .6s ease-out both}
.gm .sq .sl.an{animation:gmst .5s cubic-bezier(.3,1.5,.5,1) .15s both}
.gm .sq{width:100%;max-width:560px;margin:auto 0;display:flex;flex-direction:column;gap:.55em;color:#f4ede1;font-family:var(--gmf)}
.gm .sq .sh{display:flex;align-items:center;gap:.7em;font-family:var(--font-sans,sans-serif);font-size:.74em;line-height:1.3;color:#d9cbb8;white-space:nowrap}
.gm .sq .sl{flex:none;width:1.95em;height:1.95em;box-sizing:border-box;border:1.5px solid #d3412e;border-radius:3px;color:#e8604d;font-family:var(--gmf);font-size:1.12em;line-height:1.78em;text-align:center;transform:rotate(-5deg);background:rgba(211,65,46,.1)}
.gm .sq .sk{flex:1;min-width:0;display:flex;align-items:center}
.gm .sq .sk b{flex:none;width:.66em;height:.66em;box-sizing:border-box;border-radius:50%;border:1px solid rgba(233,216,192,.55)}
.gm .sq .sk i{flex:1;max-width:2.4em;min-width:.5em;height:0;border-top:1px dashed rgba(233,216,192,.32)}
.gm .sq .sk b.ok{background:#d3412e;border-color:#d3412e}
.gm .sq .sk i.ok{border-top:1.5px solid #d3412e}
.gm .sq .sk b.nw{border-color:#e8604d;box-shadow:0 0 0 2px rgba(232,96,77,.25);animation:gmkp 1.6s ease-in-out infinite}
.gm .sq .sk b.pp{animation:gmpp .55s ease-out}
.gm .sq .sc{flex:none;display:flex;align-items:flex-end;gap:.62em;padding:.7em .15em 0;font-size:1.2em}
.gm .sq .sc i{position:relative;display:block;width:.4em;height:1em;border-radius:1px 1px 0 0;background:linear-gradient(90deg,#b9af9c,#f4eddd 45%,#a89e8b)}
.gm .sq .sc i:before{content:"";position:absolute;left:50%;bottom:calc(100% + 1px);width:.46em;height:.8em;margin-left:-.23em;border-radius:50% 50% 50% 50%/62% 62% 38% 38%;background:radial-gradient(circle at 50% 72%,#fff7d6 0,#ffc061 36%,rgba(255,128,40,.92) 60%,rgba(255,100,30,0) 78%);filter:drop-shadow(0 0 .28em rgba(255,170,80,.95));transform-origin:50% 100%;animation:gmcf 1.3s ease-in-out infinite}
.gm .sq .sc i.of{background:linear-gradient(90deg,#6f685d,#a39b8d 45%,#655e54)}
.gm .sq .sc i.of:before{opacity:0;animation:none}
.gm .sq .sc i.go:before{animation:gmco .75s ease-out forwards}
.gm .sq .sc i.go:after{content:"";position:absolute;left:50%;bottom:100%;width:1px;height:.7em;margin-left:-.5px;background:linear-gradient(rgba(225,215,205,0),rgba(225,215,205,.55));opacity:0;animation:gmsm 1.5s ease-out .25s forwards}
.gm .sq .qt{font-size:1.06em;line-height:1.45}
.gm .sq .so{display:grid;grid-template-columns:repeat(auto-fill,minmax(6.6em,1fr));gap:.4em}
.gm .sq .so.cl{grid-template-columns:minmax(0,1fr)}
.gm .sq .so button{display:flex;align-items:center;gap:.55em;width:100%;min-height:0;margin:0;padding:.38em .7em;border-radius:8px;background:rgba(20,15,12,.86);color:#f4ede1;border:0.5px solid rgba(233,216,192,.42);font-family:var(--gmf);font-size:.94em;line-height:1.35;text-align:left;cursor:pointer;transition:background .2s,border-color .2s,opacity .3s}
.gm .sq .so.cl button{font-size:.88em;padding:.42em .85em}
.gm .sq .so button:hover{border-color:#e9d8c0}
.gm .sq .so .mo{flex:none;display:flex;align-items:center;justify-content:center;width:1.6em;height:1.6em;box-sizing:border-box;border-radius:50%;border:1px solid rgba(233,216,192,.55);font-size:.86em;line-height:1}
.gm .sq .so button[aria-pressed="true"]{background:rgba(112,30,22,.92);border-color:#e8604d}
.gm .sq .so button[aria-pressed="true"] .mo{background:#d3412e;border-color:#d3412e;color:#fff4ea}
.gm .sq .so button.gd{background:rgba(160,42,30,.95);border-color:#ff9a80;box-shadow:0 0 .9em rgba(232,96,77,.5)}
.gm .sq .so button.x{opacity:.34;text-decoration:line-through;cursor:default;border-style:dashed}
.gm .sq .so button.sh{animation:gmsh .42s}
.gm .sq .sf{display:flex;align-items:center;gap:.45em}
.gm .sq .fb{flex:1;min-width:0;font-family:var(--font-sans,sans-serif);font-size:.78em;line-height:1.45;color:#cdbfac}
.gm .sq .fb.ng{color:#ff9f8a}
.gm .sq .fb .vo{display:block;color:#f4ede1;font-family:var(--gmf);font-size:1.14em}
.gm .sq .sf button{flex:none;min-height:0;margin:0;padding:.36em .62em;border-radius:7px;font-size:.84em;line-height:1.45;background:rgba(20,15,12,.72);color:#d9cbb8;border:0.5px solid rgba(255,255,255,.22);font-family:var(--font-sans,sans-serif);cursor:pointer}
.gm .sq .sf button i{font-size:1.15em;vertical-align:-.12em}
.gm .sq .sf .sg{background:#8a2f25;color:#fbefe6;border-color:#c8412f;font-family:var(--gmf);font-size:.95em;padding:.32em 1.1em}
.gm .sq .sf .sg:hover{background:#a3372b}
.gm .sq .sf .sg:disabled{opacity:.4;cursor:default;background:#8a2f25}
.gm .sq .se{display:flex;align-items:center;gap:1em;padding:.5em .2em .3em}
.gm .sq .ss{flex:none;width:2.5em;height:2.5em;box-sizing:border-box;border:2px solid #d3412e;border-radius:4px;color:#e8604d;font-size:1.45em;line-height:2.2em;text-align:center;transform:rotate(-6deg);background:rgba(211,65,46,.1)}
.gm .sq .ss.dk{border-color:#8f8577;color:#c2b8aa;background:rgba(0,0,0,.25)}
.gm .sq .ss.an{animation:gmst .5s cubic-bezier(.3,1.5,.5,1) both}
.gm .sq .s1{font-size:1.06em;line-height:1.5}
.gm .sq .s2{font-family:var(--font-sans,sans-serif);font-size:.78em;line-height:1.5;color:#cdbfac}
.gm .sq .ink{animation:gmink .9s ease-out both}
@keyframes gmcf{0%,to{transform:none}35%{transform:scale(.9,1.1) rotate(-3deg)}70%{transform:scale(1.05,.95) rotate(2deg)}}
@keyframes gmco{0%{opacity:1}55%{opacity:.45;transform:scale(.45,1.35) translateY(-.08em)}to{opacity:0;transform:scale(.1,.3)}}
@keyframes gmsm{0%{opacity:0;transform:none}30%{opacity:.75}to{opacity:0;transform:translateY(-1.3em) scaleX(3)}}
@keyframes gmsh{20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
@keyframes gmkp{50%{box-shadow:0 0 0 4px rgba(232,96,77,.08)}}
@keyframes gmpp{0%{transform:scale(.3)}60%{transform:scale(1.45)}to{transform:none}}
@keyframes gmst{0%{opacity:0;transform:scale(1.9) rotate(-15deg)}to{opacity:1;transform:rotate(-6deg)}}
@keyframes gmop{0%{opacity:0;transform:translateY(.5em)}to{opacity:1;transform:none}}
@keyframes gmink{0%{opacity:0;filter:blur(4px)}to{opacity:1;filter:none}}
@keyframes gmfl{0%,to{opacity:.75}30%{opacity:1}55%{opacity:.82}75%{opacity:.95}}
@keyframes gmnx{50%{transform:translateY(3px)}}
@keyframes gmbr{50%{opacity:.4}}
@keyframes gmray{to{transform:translate(-50%,-50%) rotate(360deg)}}
@keyframes gmfl2{0%{opacity:0}12%{opacity:.95}to{opacity:0}}
@keyframes gmhp{0%,35%,65%,95%,to{opacity:1}50%,80%{opacity:.4}}
@media (prefers-reduced-motion:reduce){.gm *,.gm .fr:after{animation:none!important;transition:none!important}}`;
const se=document.createElement("style");se.textContent=CSS;document.head.appendChild(se);
R.classList.add("gm");
const MB=[["log","ti-history","ログ"],["map","ti-map","地図"],["inv","ti-briefcase","持ち物"],["note","ti-notebook","手帳"],["stat","ti-heart","状態"],["chart","ti-git-branch","チャート"]];
R.innerHTML=`<div class="stg" id="gst"><div class="rot" id="grt"><div class="fr" id="gfr"><img class="bg" id="gb0" alt=""><img class="bg" id="gb1" alt=""><div class="tn" id="gtn"></div><div class="fi" id="gfi" hidden></div><div class="ir" id="gir"><i></i></div><div class="tc" id="gtc"></div><canvas class="fx" id="gfx" aria-hidden="true"></canvas><div class="hud"><div class="hl"><span><b id="gch"></b><i id="gwh" style="font-style:normal"></i></span><span id="gat"></span></div><div class="hrr"><div class="hr" id="gsu" hidden></div><button type="button" class="hm" id="ghm" aria-label="メニュー"><i class="ti ti-menu-2" aria-hidden="true"></i></button></div></div><div class="mw" id="gmw"><div class="nm" id="gnm" hidden></div><div class="mc"><button type="button" id="gse">音</button><button type="button" id="gau">オート</button><button type="button" id="gsk">スキップ</button></div><div class="tx" id="gtx" aria-live="polite"></div><i class="nx" id="gnx" hidden></i></div><div class="in" id="gin" hidden></div><div class="iq" id="giq"></div><div class="ov" id="gov" hidden></div><div id="gdz"></div><div id="gtt" hidden></div></div></div></div>`;
const FR=$("gfr"),TX=$("gtx"),NM=$("gnm"),NX=$("gnx"),DZ=$("gdz"),TC=$("gtc"),TN=$("gtn"),FI=$("gfi"),CV=$("gfx"),CX=CV.getContext("2d");
const MW=$("gmw"),GI=$("gin"),GR=$("gir"),GQ=$("giq"),GS=$("gse");
const PP=D.ppl||[],send=t=>{if(typeof sendPrompt==="function")sendPrompt(t)};

const BT={御津島:{御津家本邸:"honke",本邸:"honke",北の浜:"kitahama",灯台:"toudai",東御津:"higashi",港:"minato",宿:"minato",網元:"minato",漁協:"minato",飲み屋:"minato",集落:"shuraku",郵便局:"shuraku",診療所:"shuraku",駐在所:"shuraku",商店:"shuraku",洋館:"yokan",テラス:"yokan",寺:"tera",御前神社:"gozen",神社:"gozen",南の集落:"minami",南御津:"minami",西の断崖:"dangai",断崖:"dangai",山の奥:"yamaoku",座敷:"honzashiki",挨拶:"honzashiki",親族の膳:"honzashiki",縁側:"honzashiki",客間:"honkyakuma",土蔵:"dozo",蔵:"dozo",書斎:"shosai",資料庫:"shiryoko",洋館の中:"yokannaka",酒盛り:"yokannaka"},
御墓島:{屋敷:"yashiki",離れ:"hanare",古井戸:"hanare",墓:"haka",社:"yashiro",石段:"yashiro",受付:"yashiro",崖:"gake",船着き場:"funa",入り江:"irie",崖下:"gakeshita",岩屋:"gakeshita",広間:"hiroma",精進落とし:"hiroma",縁側:"hiroma",客間:"kyakuma",部屋:"kyakuma",一間:"kyakuma",廊下:"rouka",玄関:"rouka",電話:"rouka",座敷牢:"zashikiro",北の端の一間:"zashikiro",景臣の部屋:"zashikiro",台所:"daidokoro",土間:"daidokoro",離れの中:"hanarenaka",本葬:"honsou",焼香:"honsou",舞台:"butai",拝殿:"butai",覡舞:"butai",納骨堂:"noukotsu",沖:"fune"},
東京:{天塚の家:"amatsuka",家:"amatsuka",赤薙探偵事務所:"akanagi",事務所:"akanagi"},
他:{船の上:"fune",船:"fune",嵐の海:"arashi",時化の海:"arashi",火事:"kaji",燃える島:"moerushima"}};
const GL={船の上:"fune",船:"fune",嵐の海:"arashi",時化の海:"arashi",燃える島:"moerushima"};
const IN="honzashiki honkyakuma dozo shosai shiryoko yokannaka hiroma kyakuma rouka zashikiro daidokoro hanarenaka honsou butai noukotsu amatsuka akanagi".split(" "),NO=["kaji","moerushima"];
const TCF={天塚霞望:"94cf4c82a6857276",七坂凪:"2d7c5417cd122532",赤薙寿一郎:"a365d538d631891f",天塚千葉夜:"6ccfae00726751f7",御津朔臣:"95f2f661dde332a5",御津椿:"215dd2ea88d7502b",御津景臣:"0277e3419505f5ba",白鷺礼人:"15b706bac766b0bb",花房紫乃丞:"63a3e69f55a1247a",汐見光:"7872fce2c344f2e2",朧夜一郎:"0bbec03fbf11c969"},
TCM={天塚霞望:"b3bb1269a6248b02",御津朔臣:"4cb561dccbd31003",御津椿:"ac0125da251f432a",御津景臣:"5c0109731a562eea",白鷺礼人:"a406f7ffcfcb3861",花房紫乃丞:"9da0b20b1e9717c6",汐見光:"a5af7ce71d436abf",朧夜一郎:"ac9fe33f9845a8fb"},
TCV={花房紫乃丞:{女形:"43bebb275d7cb46b"},天塚千葉夜:{仕事:"6ccfae00726751f7",私服:"a51a0bfa7dc79264",私服2:"9265468ef8a0a434"}};
const TD="vece987e00e/",SEF="aa6527f6966ab296";
const CHR={天塚霞望:["天塚 霞望","あまつか かのん","赤薙探偵事務所の探偵",""],天塚千葉夜:["天塚 千葉夜","あまつか ちはや","天塚不動産の社長","y","nagare"],赤薙寿一郎:["赤薙 寿一郎","あかなぎ じゅういちろう","赤薙探偵事務所の所長","y","shibuki"],七坂凪:["七坂 凪","ななさか なぎ","赤薙探偵事務所の探偵","y","shizuku"],御津朔臣:["御津 朔臣","みつ さくおみ","御津家の当主","k","enso"],御津椿:["御津 椿","みつ つばき","御津家の覡","k","tsubaki"],御津景臣:["御津 景臣","みつ かげおみ","土蔵に閉じ込められた男","k","kemuri"],白鷺礼人:["白鷺 礼人","しらさぎ あやと","港の洋館の若様","y","hane"],花房紫乃丞:["花房 紫乃丞","はなぶさ しのじょう","花房一座の看板女形","y","mai"],汐見光:["汐見 光","しおみ ひかる","御津島郵便局の配達員","y","nami"],朧夜一郎:["朧 夜一郎","おぼろ よいちろう","しがない官能小説家","y","tsuki"],久世源蔵:["久世 源蔵","くぜ げんぞう","御津家本家の家令","k"],堀内誠一:["堀内 誠一","ほりうち せいいち","集落の診療所の医者","y"],古賀善蔵:["古賀 善蔵","こが ぜんぞう","白鷺家の老執事","y"],石原トメ:["石原 トメ","いしはら とめ","本邸の台所の女中","k"],御津清吾:["御津 清吾","みつ せいご","浜御津の当主","k"],御津久信:["御津 久信","みつ ひさのぶ","南御津の当主","k"],御津宗一郎:["御津 宗一郎","みつ そういちろう","東御津の当主","k"],磯部サト:["磯部 サト","いそべ さと","郵便局の交換手","y"],真壁透:["真壁 透","まかべ とおる","本家で働いていた男","y"]};
const INK={enso:["ebd19378cd31c937","60e3fd10f42e4118",840,1100,0.4988,0.5014,1,0.5627,0.2393,0.7583,1.15,"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAACgqqqqqoogAEAEqqqqqqoCVFUVoKqqqqpAVVVVgKqqqqpUFQBVAYqqqopUAQBAFaiqqqoQAKoAVaCqqqoCoKoKVICqqqqqqqqqUAGqqqqqqqqqQgWgqqqqqqqqChWgqqqqqqqqKhWoqqqqqqqqKlSAqqCqqqqqqlSAqqiqqqqqqlCgqqiqqqqqqlCBqqiqqqqqqlKhKqiqqqqqqkKhKqiqqqqqqkKBKqiqqqqqqkKBKqiqqqqqqkIBKqiqqqqqqkKBKqiqqqqqqkKBKqCqqqqqqlKBKqCqqqqqqlIhKqCqqqqqqlAhqqCqqqqqqlSgqoCqqqqqKlSoqgCqqqqqKhWoqgKgqqqqChWqqgKAqqqqQgWqqgoAqKoqUAGoqioAAKgAVIGqqioAAABAFaCqqqoCAABUBaiqqqoKAABUgKqqqqqqAEEBoKqqqqqqKgCAqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqoqqqqqqqqqqqqqqqqqqqqqqiqqqqqq"],tsubaki:["89178a031a18e472","294ae07f47d39110",840,1100,0.5256,0.4791,0,0.4273,0.3238,0.7274,1.4,"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqiqoqqqAqqqqqiqKqgKAqqqqqqoKqgCgqqqCqqqqKgCgqqqgqqqqCgCoqqqoqiqqCgCqqqqqqgKACoCqqqoqCgAAAICqqqqqCgAAAKCqqqoKAAAAACqoKqoAEFQBAKqqCioAUFUFAKqqqiIAVFUVAKqqqiIAVVVVFaiqqgpAVVVVFYCqqgJAVVVVFYCqqgJAVVVVFQCoqgJQVVVVFQCoggJQVVVVFQCIggJUVVVVBQCoqgJVVVVVBQCoqgpVVVVVBQCoqgpUVVVVFQCoqgJAVVVVVQCqqgJAVVVVVQCqqgoAVVVVVaCqqgoAVVVVBaiqqgIAVFVVAKiqqgoAUFUFAKiqqioAQFUBAKqqqqoAQFUAAKqqqqoQAAAAAKqqqioEAAAAgKqqqgoBqAAAqKqqqkIAKggAKqiqqkIAqoKqqqqqqhCAqoKqqqqqKgAAoKKqqqqqKgAAqqCqqqqqKgCoKqqqqqqqCgCqKqqqqqqqCoCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqq"],kemuri:["ff2505cfd1f5abac","b954d0e9fdfb5e3d",840,1100,0.4935,0.5100,0,0.6418,0.3393,0.6476,1.5,"qqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgIgAACAqqqqKgAAAAAAoIKqCgAAAAAAAACqCgAAAAAAAACCAgAAAAAAAAAAAABQFUUVBQAAAABQVVVVFQAAgAAAVVVVFQAAqgAAVVVVBQAAqgoAVVVVBQAAqipAVVVVBQACqipAVVVVBSAKqgBAVVVVBQCoqgBAVVVVFQCqKgBAVVVVFQCqCgBAVVVVFQCqKiBAVVVVFQCqqipAVVVVFQCqqqoAVVVVFQCqqqoAVVVVBQCoqqoAVVVVBQCqqqoAVVVVAACqqqoAVVVVAICqqioAVVVVAYCqqioAVVVVAYCqqioAVVVVAaCqqioAVVVVAKiqqipAVVVVAKiqqqoAVVVVAKiqqqoAVFUVgKqqqqoCVFUVgKqqqqoCVFUVoKqqqqoKVFUVoKqqqqoKVFUFoKqqqqoKVFUFqKqqqqoKUFUBqKqqqqoKABUAqKqqqqoKABUAqqqqqqoqAAUAqqqqqqqqCgSoqqqqqqqqKgSqqqqqqqqqKoSqqqqqqqqqKoCqqqqqqqqqKoCqqqqq"],hane:["b8f365429e0aa3aa","2b6b3acff8a0ce6a",840,1100,0.5375,0.4391,0,0.7182,0.3524,0.7226,1.3,"qqqqqqCqqqqqqqqqCgCoqqqqqqqqQlWgqqqqqqqqAFWBqqqqqqoqFFUBqqqqqqoqVVUVqKqqqqoKVVVVqKqqqqpKVVVVoKqqqqpKVVVVoaqqqqpCVVVVgaqqqqpSVVVVhaqqqqpSVVVVhaqqqqpSVVVVBaqqqqpQVVVVBaqqqqpQVVVVBaqqqqpUVVVVBaqqqqpQVVVVFaiqqqpUVVVVFaiqqqpUVVVVVaiqqqpUVVVVVaiqqqpQVVVVVaiqqqpQVVVVVaiqqqpAVVVVVaiqqqpAVVVVVaiqqqoAVVVVVaiqqqoCVVVVVaiqqqoCVFVVFaiqqqoKVFVVFaqqqqoKVFVVBaqqqqoqUFVVhaqqqqoqUFVVgaqqqqqqUFVVoaqqqqqqUlVVoKqqqqqqQlVVqKqqqqqqSlUVqKqqqqqqClUVqqqqqqqqKlWFqqqqqqqqqlSBqqqqqqqqqgCgqqqqqqqqqgCgqqqqqqqqqgCgqqqqqqqqqgCAqqqqqqqqqgCAqqqqqqqqqgKAqqqqqqqqqgqgqqqqqqqqqgqqqqqqqqqqqgqqqqqq"],mai:["364afbe38a7eedf8","dc7c4d96eb684f09",840,1100,0.4893,0.4795,1,0.6191,0.2690,0.7095,1.2,"qqqKqqqqqqqqgioAqqqqqqqqqioAiqqqqqqqqgoACqqqqqqqqgAAqqqqAqqoKgAAgKqqIgKoKgAAoKqqIgCoqgAAqqqqIgCoqgAAqqqqIgCqKgCAqqqqIgCiKgCAqqqqAgACKgCgqqqqAgCAKgCgqqqqAgCAKgCoqqqqIgCoCgCoqqqqIgCICgCoqqqqKgCICgCoqqqqAgCICgGoqqqqAgCICgGoqqqqCgCoCgCoqqqqCgCACgCqqqqqCgCACgCqqqqqCgCACgCqqqqqCgCgCgGqqqqqCgCgCgGqqqqqCgCgCgWqqqqqKgCgCgWqqqqqKgCgCgWqqqqqKgCgCgWqqqqqCgCgKgWqqqqqCgCoKgSqqqqqCgCoKgSqqqqqCgCoKgSqqqqqCgCoKgSoqqqqCoCqqhSoqqqqCoCqqhCoqqqqCgCqqhCgqqqqAoCqqkKgqqqqAICqqkKAqqqqAKCqqgqBqqoqAKCqqgoEqqoCAKiqqioQoKoAAKqqqqpAAQAAgKqqqqoKUFUAoKqqqqqqAgCAqqqqqqqqqqqqqqqqqqqqqqqqqqqq"],nami:["0e4c6eb49d0ead94","0e39c4edb17e1ebc",840,1100,0.4685,0.5727,1,0.5055,0.1798,0.7571,1.25,"qqqqqqiCqqqqqqqoKiAAoKqqqqqoqgAAAKiqqqoAqAAAAKCqqgpAIAAAAICqqgoKIAAAAACoqqqqAqggAACgqqqqCqoAAACAqqqACqqqAACAqqqACqqqAgCAqqKiqqqqCgAAqqCqqqqqKgAAqqCqqqqqKgAAqqCqqqqqqgAAqqqqqqqqqgABqqqqqqqqqgIBqqqqqqqqqgIAqqqqqqqqqgIACqqqqqqqqgIACqqqqqqqqgIEqqqqqqqqqgIEqqqqqqqqqgIEqqqqqqqqqgIUqqqqqqqqqgIUqqqqqqqqqgIUAqqqqqqqqgIUAqqqqqqqqgIVKqqqqqqqqgIVqqqqqqqqqgIFqqqqqqqqqgIFqqqqqqqqqgAFqqqqqqqqqkAFCqqqqqqqKkAFqqqqqqqqKkAVqqqqqqqqClAFqqqqqqqqAlABqqqqqqqqAFQBqqqqqqoKAFQAqqqqqgAAAFWAKgAAAAAAQBWAKgCgAAgAVAWgAAAAAABAVQGoAAAAAFBVVQCoAABAVVVVBQCqQFVVVVUVAISqFFRVVVUAAoCqAAAAFAAAgKqq"],tsuki:["4a7b4e3fcfd09bd4","c340e98f4181af90",840,1100,0.5280,0.6164,0,0.5745,0.3440,0.7119,1.0,"qqqqqqqqqqqqqqqqqqqqqqqqqqoKAKCqqqqqqqoKAACqqqqqqqoqAACAqqqqqqoqAAAAqqqqqqqqAAAAqKqqqqoKAAAAqKqqqqoqAAAAoKqqqqqCAAAAgKqqqqoKAABAgKqqqqoKABBAgaqqqioIFAAAAaqqqqoAVAEABaqqqqoCVEUFhaqqqqoCVEUVBaqqqqoCVFVVBaqqqqoKVFVVBaqqqqoKVFVVBaqqqqoKVFVVBaiqqqoqVFVVFaiqqqoKVFVVFaiqqqoKVFVVFaiqqqoKVFVVFaiqqqoCVVVVFaiqqqoCVVVVFaiqqqoCVVVVFaiqqqoCVVVVFaiqqqoCVVVVBaiqqqoCVVVVBaiqqqoCVVVVBaqqqqoCVVVVBaqqqqoCVVVVBaqqqqoCVVVVBaqqqqICVVVVgaqqqqJAVVVVgaqqqqpQVVVVgaqqqqoAVVVVgaqqqqoAVFVVgaqqqqoAUFVVgaqqqqoCVEVVgKqqqqoCUFFVoKqqqqoAAFARoKqqqgAAAAABqKqqqgIAAAAAqKqqqgIAAAAAqKqqqgIAAAAAqqqq"],nagare:["9fd8b8175f526985","4894223881b03b8f",840,1100,0.4982,0.5000,0,0.8182,0.2821,0.7143,1.3,"qoqACgAAAICqqgKgAgAAAICqqgCoAAABAACqqgCoUEEAAACqKgAoUFUQAACqKgAqVFUVAYCKCgAKVFUVASCKCgIIVVVVASCICoBAVVVVFSCKgoBCVVVVFQiCAgBAVVVVBQiCAiBAVVVVBQiCAqBQVVVVFQCigKBQVVVVFYCigCBQVVVVFYCigABQVVVVFYCggABQVVVVFQCggABQVVVVEQSgoABUVVVVEQCAoABUVVVVEQCAoCBUVVVVEQAAoABUVVVVAQAIoAJUVVVVBQEAoAJUVVVVBQAAgABUVVVVFQgAgABQVVVVFQgAgABQVVVVVQgAgAJQVVVVVQAIggJQVVVVVQAIggJAVVVVFQAIAAJAVVVVVQgIAAJAVVVVBQgAAgBAVVVVFQgAAghQVVVVBQoAAghQVVVVBQoAAghQVVVVBQiACgBVVVVVAQCACgBVVVVVAYCAigBQVVVVAYCgggBQVVVVAIAgggAUVVVVACAoAgAEUFUVACAIKgAAVFUFAAiAKgAAAEUFIICiKgAAQEEBIICgqgAAUEAACKCqqgAAABAAAqCq"],shibuki:["cc0108d077848dbe","5e4e095a9ca6c536",840,1100,0.5060,0.4741,0,0.6664,0.2369,0.7750,0.85,"qqqKKgqCqqqqqgqqAqqqqqqqqgqqAoCioqqqqiqoAoiioKqqoKoAAIiiqqqqAqpAAYAgoKqqCqpQVQEgoCqoKqBUVRUAoAqgqoBUVVVVAAKgIABUVVVVgQCoigBUVVVVBQCqAABVVVVVBYCqKABUVVVVFaCqKgBVVVVVVaiqqgBVVVVVVaiqqgJVVVVVVaiqqipVVVVVVaGgqipVVVVVVQGgqipUVVVVVQEAqqpUVVVVVQWgqgJUVVVVVaGqqiJUVVVVVQGqqqpUVVVVVQGoqgpUVVVVVQUAqgpVVVVVVYUqqipVVVVVVQGqqipVVVVVVQWoqgJVVVVVVYGqKgBVVVVVVaGqCiBUVVVVVYCqgqpUVVVVFQioqqpUVVVVBSCgqqpUVVVVoaACqipQVVVVoIIqKihAVVUFqoKqqqJKVVWFqKKqqqAKVVWFqKqqqqoqUBWEqqqqqqqKChCAqqqqqqqKChCAqqqqqqqqCgCAqqqqqqqqCgCAqqqqqqqqCgCAqqqqqqqqCgiAqqqqqqqqigKqqqqqqqqqigqqqqqqqqqqqqqqqqqq"],shizuku:["00ace741e9059766","146efd4529f4128f",840,1100,0.5024,0.6050,0,0.5891,0.2690,0.7357,1.2,"qqqqqqqqqqqqqqqqqqqoqqqqqqqqqiqoqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqgqqqqqqqqqqqgKoqqqqqqqqqgCgqqqqqqqqqgCgqqqqqqqqKgCAqqqqqqqqCgAAqqqqqqqqCgQAqqqqqqqqAkQEqqqqqqqqUFUVqKqqqqqqUFUVqKqqqqoqVFVVoKqqqqoKVFVVoKqqqqoKVVVVgKqqqqpCVVVVgaqqqqpSVVVVhaqqqqpUVVVVBaqqqqpUVVVVFaqqqipVVVVVVaiqqipVVVVVVaiqqipVVVVVVaCqqgpVVVVVVaGqqkpVVVVVVaGqqkpVVVVVVaGqqkpVVVVVVaGqqkpVVVVVVYGqqkpVVVVVVYGqqipVVVVVVaCqqipVVVVVVaiqqipVVVVVVaiqqqpUVVVVFaiqqqpUVVVVFaqqqqpSVVVVhaqqqqpCVVVVgaqqqqoqVVVVoKqqqqqqUFUFqqqqqqqqAhSAqqqqqioAAAAAqqqqqgAAAAAAAKCqqoICqKqqiqKqKgAAAAAAAACgqgAAAAAAAACqqqqqAgCAqqqq"]};
const fnm=n=>{if(!n)return "";if(CHR[n])return n;for(const k in CHR)if(k.includes(n)||n.includes(k))return k;return ""};
const tcOf=n=>{if(!n)return "";if(TCF[n])return n;for(const k in TCF)if(k.includes(n)||n.includes(k))return k;return ""};
const fd=(t,o)=>{let b="",k=0,e=-1;for(const n in o){const p=t.lastIndexOf(n);if(p<0)continue;const q=p+n.length;if(n.length>k||n.length===k&&q>e){k=n.length;e=q;b=o[n]}}return b};
const isl=at=>/^御津島/.test(at)?"御津島":/^御墓島/.test(at)?"御墓島":/^東京/.test(at)?"東京":D.map&&D.map.island===2?"御墓島":D.map&&D.map.island===1?"御津島":"";
const al=Object.assign({},...Object.values(BT)),ids=new Set(Object.values(al));
function bgOf(c){if(c.bg==="暗転")return "";const is=isl(c.at||"");if(c.bg)return (BT[is]||{})[c.bg]||al[c.bg]||(ids.has(c.bg)?c.bg:"");return fd((c.at||"").replace(/^(御津島|御墓島|東京)・?/,""),Object.assign({},BT[is]||{},GL))||(is&&D.map&&D.map.here&&c.at===D.at?fd(D.map.here,BT[is]||{}):"")}
const tiOf=w=>{if(/夜明け|明け方/.test(w||""))return 0;const s=[...(w||"")].reverse();for(const c of s){const i="朝昼夕夜".indexOf(c);if(i>=0)return i}return 1};
const wxOf=w=>Math.max(0,["晴","曇","雨","時化"].indexOf(w));
const BF=[["brightness(1.04) saturate(.92)","linear-gradient(rgba(255,206,180,.2),rgba(255,236,214,.04))","normal",""],["","","normal",""],["brightness(.92) saturate(1.08)","linear-gradient(rgba(255,128,60,.42),rgba(140,50,90,.34))","multiply","sepia(.25) saturate(1.1) brightness(.9)"],["brightness(.5) saturate(.5)","radial-gradient(circle at 82% 10%,rgba(200,215,255,.22),rgba(0,0,0,0) 30%),linear-gradient(rgba(16,24,64,.52),rgba(10,14,40,.48))","multiply","brightness(.48) saturate(.55) contrast(.95)"]],
NI=["brightness(.6) saturate(.62) sepia(.12)","linear-gradient(rgba(70,45,25,.45),rgba(52,32,18,.5))","multiply","brightness(.62) saturate(.72) sepia(.16)"],
WO=["","saturate(.75) brightness(.92) contrast(.97)","saturate(.62) brightness(.82) contrast(.94)","saturate(.5) brightness(.7) contrast(.94)"],WI=["","brightness(.97)","brightness(.92) saturate(.88)","brightness(.86) saturate(.8)"];
const j=(...a)=>a.filter(Boolean).join(" ")||"none";

const S0=Array.isArray(D.S)?D.S:[],first=S0.find(s=>s&&typeof s==="object"&&!Array.isArray(s));
const MAIN=new Set(["天塚千葉夜","赤薙寿一郎","七坂凪","御津朔臣","御津椿","御津景臣","白鷺礼人","花房紫乃丞","汐見光","朧夜一郎"]),KB=["天塚霞望"],NW=D.note&&Array.isArray(D.note.who)?D.note.who:null,KN0=NW||Array.isArray(D.met)?new Set(KB.concat((NW||[]).map(x=>fnm(Array.isArray(x)?x[0]:x)),(D.met||[]).map(fnm)).filter(Boolean)):null,INS=new Set(S0.filter(s=>s&&typeof s==="object"&&!Array.isArray(s)&&s.intro).map(s=>fnm(typeof s.intro==="string"?s.intro:s.intro.n||"")).filter(k=>MAIN.has(k)));
const unk0=()=>{const u=new Set();if(!KN0)return u;for(const k of MAIN)if(!KN0.has(k)||INS.has(k))u.add(k);return u};
let UNK=unk0();const nmD=n=>{const k=fnm(n);return k&&UNK.has(k)?"？？？":n};
const FB=window.MZFB||"https://cdn.jsdelivr.net/npm/@fontsource/shippori-mincho-b1@5.3.0/500.css";
const FT={衡山毛筆:["MZ Kouzan","kouzan"],怖い明朝:["MZ Kowai","kowai"],疎石:["MZ Soseki","soseki"],きろ字:["MZ Kiloji","kiloji"],瀬戸:["MZ Seto","seto"],隷書:["MZ Reisho","reisho"]},FTN={};for(const k in FT)FTN[FT[k][0]]=k;
const CP={},cssP=u=>CP[u]||(CP[u]=new Promise(r=>{const l=document.createElement("link");l.rel="stylesheet";l.href=u;l.onload=l.onerror=()=>r();document.head.appendChild(l)}));
const ftLoad=n=>FT[n]?cssP(SB+"fonts/"+FT[n][1]+"/font.css"):Promise.resolve(),ftF=n=>FT[n]?`'${FT[n][0]}',var(--gmf)`:"";
cssP(FB);
const ST0={ch:D.ch,at:D.at,when:D.when,wx:D.wx,bg:D.bg||"",fx:D.fx||"",ft:D.ft||"",tc:D.tc!==undefined?[].concat(D.tc).map(tcOf).filter(Boolean):PP.map(p=>tcOf(p.n)).filter(Boolean).slice(0,2),tv:D.tv||{}};
let C={},bid="",bl=0,SPK="",FX={rn:0,lt:0,em:0,w:0,I:0},fxOn=0;
function look(){const w=wxOf(C.wx),I=IN.includes(bid),N=NO.includes(bid),F=C.fx==="火事",t=N?["","","normal",""]:F?["brightness(.82) saturate(1.15) sepia(.3)","linear-gradient(rgba(120,30,0,.16),rgba(60,10,0,.4))","multiply","sepia(.35) saturate(1.3) brightness(.95)"]:tiOf(C.when)===3&&I?NI:BF[tiOf(C.when)];return {w,I,N,t,F,bf:j(t[0],N||F?"":(I?WI:WO)[w]),pf:j(N?"":t[3],!N&&!F&&!I&&w&&"saturate(.8) brightness(.94)")}}
function paint(){TX.style.fontFamily=ftF(C.ft);if(C.ft)ftLoad(C.ft);
const id=bgOf(C);
if(id!==bid){bid=id;const url=id?SB+"bg/"+id+".webp":"",cu=$("gb"+bl),nx=$("gb"+(1-bl));if(!id)cu.classList.remove("on");else if(!(cu.classList.contains("on")&&cu.src===url)){const sw=()=>{nx.classList.add("on");cu.classList.remove("on");bl=1-bl};nx.alt=`${C.at||""}の場面`;nx.onerror=null;if(nx.src===url&&nx.complete&&nx.naturalWidth)sw();else{nx.onload=sw;nx.src=url}}}
const L=look(),DK=C.bg==="暗転";[$("gb0"),$("gb1")].forEach(e=>e.style.filter=L.bf);TN.style.background=DK?"none":L.t[1]||"none";TN.style.mixBlendMode=L.t[2];FI.hidden=DK||!L.F;TC.style.opacity=DK?0:"";
FR.style.background=DK?"#050404":id?"#1e1b18":["#4a5a6e","#6b7f93","#5a3f3a","#141826"][tiOf(C.when)];
$("gch").textContent=C.ch||D.ch||"";$("gwh").textContent=C.when||"";$("gat").textContent=C.at||"";
tcPaint();
FX=DK?{rn:0,lt:0,em:0,w:0,I:0}:{rn:!L.I&&L.w>1&&bid!=="moerushima"?1:0,lt:L.w>2&&!L.N?1:0,em:L.F||L.N?1:0,w:L.w,I:L.I};
if((FX.rn||FX.lt||FX.em)&&!fxOn){fxOn=1;fxSize();if(RM)fxDraw(1800);else requestAnimationFrame(fxLoop)}
if(!(FX.rn||FX.lt||FX.em)){fxOn=0;CX.clearRect(0,0,CV.width,CV.height)}}
let tcK="";
function tcFile(k){const v=C.tv&&C.tv[k],w=C.when||"";if(v==="喪服"&&TCM[k])return TCM[k];if(v==="通常")return TCF[k];if(v&&TCV[k]&&TCV[k][v])return TCV[k][v];
if(/九月三日/.test(w)&&TCM[k])return TCM[k];if(k==="天塚千葉夜"&&(bid==="amatsuka"||/天塚の家/.test(C.at||"")))return TCV[k][/^(十月|十一月|十二月|翌)/.test(w)?"私服2":"私服"];return TCF[k]}
function tcPaint(){const L=look(),n=C.tc.slice(-2),f=n.map(tcFile),key=n.map((k,i)=>k+"="+f[i]).join("|");
if(key!==tcK){tcK=key;TC.innerHTML=n.map((k,i)=>`<img alt="${nmD(k)}" data-n="${k}" src="${SB}${TD}${f[i]}.webp">`).join("");TC.querySelectorAll("img").forEach(e=>e.onerror=()=>e.remove())}
TC.querySelectorAll("img").forEach(e=>{const k=e.dataset.n;e.alt=nmD(k);e.style.left=(n.length>1?[30,70][n.indexOf(k)]:50)+"%";e.style.filter=j(L.pf,SPK&&SPK!==k&&"brightness(.68)")})}
let YK=0,RO=90,OV="",cs=null,lastBox="";try{const v=JSON.parse(localStorage.getItem("mzyk")||"{}");YK=v.y?1:0;RO=v.r===-90?-90:90}catch(x){}
const saveYK=()=>{try{localStorage.setItem("mzyk",JSON.stringify({y:YK,r:RO}))}catch(x){}};
const fit=()=>{const sh=Math.min(screen.width||9999,screen.height||9999),land=(screen.orientation&&/landscape/.test(screen.orientation.type||""))||Math.abs(+window.orientation||0)===90,wide=!YK&&land&&R.clientWidth>520,mw=wide?R.clientWidth:Math.round(Math.max(360,Math.min(720,(sh-120)*1.5)));FR.style.maxWidth=mw+"px";if(wide){FR.style.aspectRatio="auto";FR.style.height=Math.max(220,sh-96)+"px"}else{FR.style.aspectRatio="";FR.style.height=""}FR.style.fontSize=Math.max(13,Math.min(19,FR.clientWidth/26)).toFixed(1)+"px"};
function layout(){R.classList.toggle("yk",!!YK);const st=$("gst"),rt=$("grt");
if(YK){const W=st.clientWidth||R.clientWidth,L=Math.max(screen.width||0,screen.height||0)||760,H=Math.round(Math.max(W*1.45,Math.min(L-180,W*2.3)));st.style.height=H+"px";rt.style.width=H+"px";rt.style.height=W+"px";rt.style.left=(RO>0?W:0)+"px";rt.style.top=(RO>0?0:H)+"px";rt.style.transform=`rotate(${RO}deg)`}
else{st.style.height="";rt.style.cssText=""}
fit();const b=TX.clientWidth+"x"+TX.clientHeight;if(typeof fxSize==="function"){fxSize();if(RM&&fxOn)fxDraw(1800)}if(b!==lastBox){const ch=lastBox!=="";lastBox=b;if(ch)repage()}}
let W2=0,H2=0;
const fxSize=()=>{const k=devicePixelRatio||1;W2=CV.clientWidth;H2=CV.clientHeight;CV.width=W2*k;CV.height=H2*k;CX.setTransform(k,0,0,k,0,0)};
addEventListener("resize",()=>layout());
const q=(s=>()=>(s=s*16807%2147483647)/2147483647)(7),RD=Array.from({length:170},()=>[q(),q(),q()]),EB=Array.from({length:46},()=>[q(),q(),q(),q()]);
function fxDraw(n){CX.clearRect(0,0,W2,H2);const w=FX.w;
if(FX.rn){const sl=w>2?-.42:-.15,ln=w>2?16:11,sp=w>2?.95:.45;CX.strokeStyle=`rgba(220,228,240,${w>2?.5:.42})`;CX.lineWidth=1;CX.beginPath();RD.slice(0,w>2?170:90).forEach(r=>{const yy=(r[1]*(H2+24)+n*sp*(.8+r[2]*.5))%(H2+24)-12,a=r[0]*(W2+60)-20+(yy+12)*sl;CX.moveTo(a,yy);CX.lineTo(a+sl*ln,yy+ln)});CX.stroke()}
if(FX.em)EB.forEach(e=>{const lf=((n/1e3)*(.12+e[2]*.18)+e[3])%1,xx=e[0]*W2+Math.sin(n/700+e[3]*9)*14,yy=H2*(1.02-lf*(.75+e[1]*.3)),a=(1-lf)*(.55+.45*Math.sin(n/90+e[3]*20));CX.fillStyle=`rgba(255,${150+e[1]*60|0},70,${Math.max(0,a).toFixed(2)})`;CX.beginPath();CX.arc(xx,yy,.8+e[2]*1.6,0,7);CX.fill()});
if(FX.lt&&!RM){const u=(n/1e3)%9.5;if(u<.09||u>.21&&u<.28){CX.fillStyle=`rgba(235,240,255,${FX.I?.12:.24})`;CX.fillRect(0,0,W2,H2)}}}
function fxLoop(n){if(!fxOn||!CV.isConnected)return;fxDraw(n);requestAnimationFrame(fxLoop)}
function scene(s){const ch=s.at!==undefined&&s.at!==C.at;C=Object.assign({},C,s);if(s.tc!==undefined)C.tc=[].concat(s.tc).map(tcOf).filter(Boolean);else if(ch||s.bg==="暗転")C.tc=[];if(s.at!==undefined&&s.bg===undefined)C.bg="";if(ch&&s.fx===undefined)C.fx="";if(ch&&s.ft===undefined)C.ft="";if(ch&&s.tv===undefined)C.tv={};paint()}
const LOG=[];let si=-1,pq=[],pi=0,typing=false,full="",shown=0,tm=0,at_=0,AU=false,ended=false;
const sp=t=>{const a=[];let b="";for(let i=0;i<t.length;i++){b+=t[i];if("。！？!?".includes(t[i])){while(i+1<t.length&&"」』）)".includes(t[i+1]))b+=t[++i];a.push(b);b=""}}if(b)a.push(b);return a};
function pages(text){const old=TX.textContent,fits=t=>{TX.textContent=t;return TX.scrollHeight<=TX.clientHeight+2};const out=[];let cur="";
for(const s of sp(text)){if(fits(cur+s)){cur+=s;continue}if(cur){out.push(cur);cur=""}if(fits(s)){cur=s;continue}let pc="";for(const c of s){if(fits(pc+c)){pc+=c;continue}const k=pc.lastIndexOf("、");if(k>pc.length*.5){out.push(pc.slice(0,k+1));pc=pc.slice(k+1)+c}else{out.push(pc);pc=c}}cur=pc}
if(cur)out.push(cur);TX.textContent=old;return out.length?out:[""]}
function done(){typing=false;NX.hidden=false;clearTimeout(at_);if(AU)at_=setTimeout(adv,1100+full.length*35)}
function type(t){clearInterval(tm);clearTimeout(at_);full=t;shown=0;typing=true;NX.hidden=true;if(RM){TX.textContent=t;done();return}TX.textContent="";tm=setInterval(()=>{shown++;TX.textContent=full.slice(0,shown);if(shown>=full.length){clearInterval(tm);done()}},26)}
function tcAdd(n){const k=tcOf(n);if(k&&!C.tc.includes(k))C.tc=C.tc.concat(k).slice(-2);return k}
function show(p){NM.hidden=!p.n;NM.textContent=nmD(p.n);NM.style.background=p.n==="霞望"?"#36506e":"#8a2f25";SPK=tcAdd(p.n);tcPaint();type(p.t)}
function adv(){if(INB){if(performance.now()-INB.t0>800)introEnd();return}if(ended)return;if(typing){clearInterval(tm);TX.textContent=full;done();return}
if(pi+1<pq.length){pi++;show(pq[pi]);return}
while(++si<S0.length){const s=S0[si];
if(typeof s==="string"){LOG.push(["",s]);cs={n:"",t:s};pq=pages(s).map(t=>({n:"",t}));pi=0;show(pq[0]);return}
if(Array.isArray(s)){LOG.push([nmD(s[0]),s[1]]);cs={n:s[0],t:s[1]};pq=pages(s[1]).map(t=>({n:s[0],t}));pi=0;show(pq[0]);return}
if(s&&typeof s==="object"){if(s.intro){intro(typeof s.intro==="string"?{n:s.intro}:s.intro,()=>adv());return}if(s.door){const o=Object.assign({},s);delete o.door;scene(o);NX.hidden=true;TX.textContent="";NM.hidden=true;door(s.door,()=>adv());return}scene(s)}}
end()}
function skip(){introStop();clearInterval(tm);clearTimeout(at_);let lt=null;while(++si<S0.length){const s=S0[si];if(typeof s==="string"){LOG.push(["",s]);lt=["",s]}else if(Array.isArray(s)){LOG.push([nmD(s[0]),s[1]]);lt=[s[0],s[1]];tcAdd(s[0])}else if(s&&typeof s==="object"){if(s.intro){UNK.delete(fnm(typeof s.intro==="string"?s.intro:s.intro.n||""));continue}const o=Object.assign({},s);delete o.door;scene(o)}}if(lt){const pg=pages(lt[1]);NM.hidden=!lt[0];NM.textContent=nmD(lt[0]);NM.style.background=lt[0]==="霞望"?"#36506e":"#8a2f25";TX.textContent=pg[pg.length-1];full=TX.textContent;cs={n:lt[0],t:lt[1]};SPK=tcOf(lt[0])}tcPaint();typing=false;end()}
const esc=t=>String(t).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;"),chT=c=>typeof c==="string"?c:c.t,chS=c=>typeof c==="string"?c:c.id?`${c.t}〔${c.id}〕`:c.t;
const dv=s=>{const m=String(s||"").replace(/[−－]/g,"-").replace(/＋/g,"+").match(/[-+]?\d+/);return m?+m[0]:0},cp=v=>Math.max(0,Math.min(100,v));
function endHTML(o){const nc=(D.note&&D.note.clue||[]).filter(c=>c[1]),pd=PP.filter(p=>p.diff),rd=dv(D.rdiff);
let sm="";nc.forEach(c=>sm+=`<span class="k">手帳</span><span>${c[0]}</span>`);pd.forEach(p=>sm+=`<span class="k">${nmD(p.n)}</span><span>好感度 ${p.like}％（${p.diff}）</span>`);if(rd)sm+=`<span class="k">疑い</span><span>${D.rumor}／5（${D.rdiff}）</span>`;if(D.cond)sm+=`<span class="k">霞望</span><span>${D.cond}</span>`;
return `<div class="ce">${sm?`<div class="cs">${sm}</div>`:""}${(D.cho||[]).length?`<div class="cb">${D.cho.map(c=>`<button type="button" data-s="${esc(chS(c))}">${esc(chT(c))}</button>`).join("")}</div>`:""}<div class="cf"><button type="button" data-r="1">最初から読み直す</button><button type="button" data-ov="menu">メニュー</button></div></div>`}
function end(){ended=true;typing=false;clearTimeout(at_);NX.hidden=true;
if(C.at!==D.at||C.when!==D.when||C.wx!==D.wx||C.ch!==D.ch)scene({ch:D.ch,at:D.at,when:D.when,wx:D.wx});SPK="";tcPaint();
const fin=()=>{OV="end";ovPaint()};if(D.end)door(D.end,fin,1);else fin()}
function repage(){if(ended||!cs||!pq.length)return;clearInterval(tm);clearTimeout(at_);let off=0;for(let k=0;k<pi;k++)off+=pq[k].t.length;const np=pages(cs.t);let acc=0,ni=np.length-1;for(let k=0;k<np.length;k++){if(acc+np[k].length>off){ni=k;break}acc+=np[k].length}pq=np.map(t=>({n:cs.n,t}));pi=ni;full=pq[pi].t;TX.textContent=full;typing=false;NX.hidden=false;if(AU)at_=setTimeout(adv,1100+full.length*35)}
const SU=D.sui&&Array.isArray(D.sui.q)&&D.sui.q.length?D.sui:null,KN="一二三四五六七八九十",sA=q=>[].concat(q.a).map(Number),sL=SU?Math.max(1,Math.min(9,+SU.life||3)):0;
let sq=0,sm=0,sel=[],sx=SU?SU.q.map(()=>[]):[],sst=0,sfb=null,slk=0,sjs=-1,sik=-1,sek=0,sbad=[],sfat=0,sop=0;
const sMo=n=>String(n).replace(/^(御津|汐見|花房|白鷺|朧|天塚|磯部|堀内|久世|赤薙|七坂)(?=.)/,"").charAt(0),
sNum=(k,w)=>w?(["ひとり","ふたり"][k-1]||(KN[k-1]||k)+"人"):(["ひとつ","ふたつ"][k-1]||(KN[k-1]||k)+"つ"),
sHint=q=>`${sNum(sA(q).length,q.k==="誰")}選んで、突きつける`,sNo=i=>`問${KN[i]||i+1}`;
function sRes(){const ok=sst>0,id=ok?SU.ok||(SU.id?SU.id+"a":""):SU.ng||(SU.id?SU.id+"b":""),bad=[...new Set(sbad)],t=`【推理】${ok?"解けた":"解けなかった"}（外したのは${sm}回${ok?"":`。${sNo(sq)}で止まった`}${bad.length?`。名指しを外した相手：${bad.join("、")}`:""}）`;return id?`${t}〔${id}〕`:t}
function suiHTML(){const Q=SU.q,n=Q.length,q=Q[sq],fin=sst!==0;
const ib=`<button type="button" data-sn="1" aria-label="手帳"><i class="ti ti-notebook" aria-hidden="true"></i></button><button type="button" data-ov="menu" aria-label="メニュー"><i class="ti ti-menu-2" aria-hidden="true"></i></button>`;
const op=!sop&&!RM;sop=1;const hd=`<div class="sh"><span class="sl${op?" an":""}" aria-hidden="true">推</span><span>${fin?"":`${sNo(sq)}／${KN[n-1]||n}`}</span><span class="sk" aria-hidden="true">${Q.map((_,i)=>{const ok=i<sq||sst>0;return `${i?`<i class="${ok?"ok":""}"></i>`:""}<b class="${ok?"ok":i===sq&&!fin?"nw":""}${i===sjs&&!RM?" pp":""}"></b>`}).join("")}</span><span class="sc" role="img" aria-label="残りの灯 ${sL-sm}">${Array.from({length:sL},(_,i)=>`<i${i>=sL-sm?' class="of"':""}></i>`).join("")}</span></div>`;
sjs=-1;let bd;
if(!fin){const who=q.k==="誰",xs=sx[sq],k=sA(q).length,ink=sik!==sq;sik=sq;
const no=q.o.length,nc=who?(no===4?(FR.clientWidth>=560?4:2):Math.min(3,no)):1;
bd=`<div class="qt${ink?" ink":""}">${esc(q.t)}</div><div class="so${who?"":" cl"}" style="grid-template-columns:repeat(${nc},minmax(0,1fr))" role="group" aria-label="答え">${q.o.map((o,j)=>{const x=xs.includes(j);return `<button type="button" data-so="${j}"${x?' class="x" aria-disabled="true"':""} aria-pressed="${sel.includes(j)}">${who?`<span class="mo" aria-hidden="true">${esc(sMo(o))}</span>`:""}<span>${esc(o)}</span></button>`}).join("")}</div><div class="sf"><div class="fb${sfb?" ng":""}" aria-live="polite">${sfb?sfb.h:sHint(q)}</div>${ib}<button type="button" class="sg" data-sg="1"${sel.length===k&&!slk?"":" disabled"}>突きつける</button></div>`}
else{const ok=sst>0,an=!sek&&!RM;sek=1;
bd=`<div class="se"><span class="ss${ok?"":" dk"}${an?" an":""}" aria-hidden="true">${ok?"解":"止"}</span><div><div class="s1">${ok?"推理の筋が、ひとつにつながった。":sfat?"その名指しは、もう取り消せない。":"灯が、すべて消えた。"}</div><div class="s2">${ok?(sm?`外したのは${KN[sm-1]||sm}回`:"一度も外さなかった"):`${sNo(sq)}「${esc(q.t)}」で止まった`}</div></div></div><div class="sf"><div class="fb"></div>${ib}<button type="button" class="sg" data-s="${esc(sRes())}">${ok?"推理を突きつける":"先へ進む"} ↗</button></div>`}
return `<div class="sq${op?" op":""}">${hd}${bd}</div>`}
function sPick(j){if(!SU||sst||slk)return;const q=SU.q[sq];if(sx[sq].includes(j))return;const n=sA(q).length,ov=$("gov");sel=sel.includes(j)?sel.filter(v=>v!==j):n>1?[...sel,j].slice(-n):[j];
ov.querySelectorAll("[data-so]").forEach(b=>b.setAttribute("aria-pressed",sel.includes(+b.dataset.so)));const g=ov.querySelector("[data-sg]");if(g)g.disabled=sel.length!==n;
if(sfb){sfb=null;const fb=ov.querySelector(".fb");if(fb){fb.className="fb";fb.textContent=sHint(q)}}}
function sJudge(){if(!SU||sst||slk)return;const q=SU.q[sq],A=sA(q);if(sel.length!==A.length)return;
const ov=$("gov"),bs=[...ov.querySelectorAll("[data-so]")],g=ov.querySelector("[data-sg]"),fb=ov.querySelector(".fb");slk=1;if(g)g.disabled=true;
if(sel.every(j=>A.includes(j))){bs.forEach(b=>{if(sel.includes(+b.dataset.so))b.classList.add("gd")});if(fb){fb.className="fb";fb.textContent="筋が通った。"}
setTimeout(()=>{sjs=sq;sel=[];sfb=null;slk=0;if(sq+1>=SU.q.length)sst=1;else sq++;ovPaint()},RM?0:820);return}
sm++;const bad=sel.filter(j=>!A.includes(j)),xr=bad.map(j=>q.x&&q.x[j]).filter(Boolean)[0];sx[sq].push(...bad);if(q.k==="誰")bad.forEach(j=>sbad.push(q.o[j]));sfat=q.fatal?1:0;
const over=sfat||sm>=sL;sfb={h:`${xr?`<span class="vo">${esc(Array.isArray(xr)?xr.join(""):xr)}</span>`:""}違う。灯がひとつ消えた。`};
bs.forEach(b=>{if(bad.includes(+b.dataset.so))b.classList.add("sh")});const cd=ov.querySelectorAll(".sc i")[sL-sm];if(cd)cd.className=RM?"of":"go";
const sc=ov.querySelector(".sc");if(sc)sc.setAttribute("aria-label",`残りの灯 ${sL-sm}`);if(fb){fb.className="fb ng";fb.innerHTML=sfb.h}
setTimeout(()=>{sel=[];slk=0;if(over)sst=-1;ovPaint()},RM?0:over?1400:600)}
function ovPaint(){const ov=$("gov");if(!OV){ov.hidden=true;ov.innerHTML="";ov.className="ov";FR.classList.remove("cz","sz");return}ov.hidden=false;ov.className=OV==="end"?(SU?"ov ve su":"ov ve"):"ov";FR.classList.toggle("sz",OV==="end"&&!!SU);FR.classList.toggle("cz",OV==="end");if(OV==="end"){ov.innerHTML=SU?suiHTML():endHTML(true);return}
const hd=`${ended?`<button type="button" class="sb2" data-ov="end">${SU?"推理に戻る":"選択肢に戻る"}</button>`:""}${YK?`<button type="button" class="sb2" data-yk="flip"><i class="ti ti-rotate-2" aria-hidden="true"></i> 向きを反対に</button><button type="button" class="sb2" data-yk="off">縦に戻す</button>`:`<button type="button" class="sb2" data-yk="on"><i class="ti ti-device-mobile-rotated" aria-hidden="true"></i> 横画面</button>`}<button type="button" class="sb2" data-ov="close" aria-label="閉じる"><i class="ti ti-x" aria-hidden="true"></i></button>`;
ov.innerHTML=`<div class="box"><div class="row" style="margin-bottom:8px;align-items:center"><span class="sec" style="margin:0">メニュー</span><span style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">${hd}</span></div>${`<div class="tb">${MB.map(([k,i,l])=>`<button type="button" data-v="${k}" class="${V===k?"on":""}"><i class="ti ${i}" aria-hidden="true"></i> ${l}</button>`).join("")}<button type="button" data-s="セーブ"><i class="ti ti-device-floppy" aria-hidden="true"></i> セーブ ↗</button></div>${panelHTML()}`}</div>`}
let DH=null,DSN=false,DQ=null;
function dzStop(){if(DH){DSN=DH.sound();DH.stop();DH=null}DZ.innerHTML="";DZ.className=""}
function dzLoad(cb){if(window.MZDoor)return cb(1);if(DQ){DQ.push(cb);return}DQ=[cb];const sc=document.createElement("script");let ok=0;const fin=v=>{if(ok)return;ok=1;const q=DQ;DQ=null;q.forEach(f=>f(v))};sc.src=SB+"game/door.js";sc.onload=()=>fin(window.MZDoor?1:0);sc.onerror=()=>fin(0);setTimeout(()=>fin(window.MZDoor?1:0),6000);document.head.appendChild(sc)}
function door(dd,next,keep){dzStop();DZ.className="dkn"+(keep?" kp":"");DZ.style.pointerEvents="auto";DZ.style.zIndex="5";let gone=0;const go=()=>{if(gone)return;gone=1;if(keep){DZ.style.pointerEvents="none";next();return}const el=DZ.firstChild;if(el)el.classList.add("out");setTimeout(()=>{dzStop();DZ.style.pointerEvents="none"},620);next()};
dzLoad(ok=>{if(gone)return;if(ok){DH=window.MZDoor(DZ,dd,{sound:DSN,onTap:go})}else{DZ.innerHTML=`<div class="dz" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:#0b0a0a;color:#f2ece1;font-family:serif;cursor:pointer"><div style="writing-mode:vertical-rl;font-size:1.6em;letter-spacing:.3em">${esc(dd.no||"")}　${esc(dd.ti||"")}</div></div>`;DZ.firstChild.addEventListener("click",go)}})}
let SEON=1,SAC=null,SEB={},SEDL=0,INB=null,PT=null;try{SEON=localStorage.getItem("mzse")==="0"?0:1}catch(x){}
GS.classList.toggle("on",!!SEON);
function seLoad(){if(SEDL||window.MZSE)return;SEDL=1;const sc=document.createElement("script");sc.src=SB+TD+SEF+".js";sc.onload=()=>{if(SAC)["k","y"].forEach(id=>seBuf(id,()=>{}))};document.head.appendChild(sc)}
function seCtx(){try{if(!SAC){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;SAC=new A()}if(SAC.state==="suspended")SAC.resume();seLoad();return SAC}catch(x){return null}}
function seBuf(id,cb){if(SEB[id])return cb(SEB[id]);const M=window.MZSE,c=SAC;if(!M||!M[id]||!c)return cb(null);try{const b=atob(M[id]),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);c.decodeAudioData(u.buffer,x=>{SEB[id]=x;cb(x)},()=>cb(null))}catch(x){cb(null)}}
function sePlay(id){if(!SEON||!id)return;const c=seCtx();if(!c)return;seBuf(id,b=>{if(!b)return;try{const s=c.createBufferSource(),g=c.createGain();g.gain.value=.8;s.buffer=b;s.connect(g);g.connect(c.destination);s.start()}catch(x){}})}
R.addEventListener("pointerdown",()=>{if(SEON&&INS.size)seCtx()},{passive:true});if(INS.size)seLoad();
const BGF="09f6504afa486e14";let BGON=1,BGB=null,BGS=null,BGG=null,BGDL=0,BGW=0,BGH=0;try{BGON=localStorage.getItem("mzbgm")==="0"?0:1}catch(x){}
function acNew(){try{if(!SAC){const A=window.AudioContext||window.webkitAudioContext;if(A)SAC=new A()}}catch(x){}return SAC}
function bgDec(){if(BGB||BGH||!window.MZBGM||!acNew())return;BGH=1;try{const b=atob(window.MZBGM.t),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);SAC.decodeAudioData(u.buffer,x=>{BGB=x;if(BGW)bgPlay()},()=>{BGH=0})}catch(x){BGH=0}}
function bgLoad(){if(window.MZBGM)return bgDec();if(BGDL)return;BGDL=1;const sc=document.createElement("script");sc.src=SB+TD+BGF+".js";sc.onload=bgDec;sc.onerror=()=>{BGDL=0};document.head.appendChild(sc)}
function bgPlay(){BGW=1;if(!BGON||BGS)return;const c=seCtx();if(!c)return;if(!BGB){bgLoad();return}try{const s=c.createBufferSource(),g=c.createGain(),t=c.currentTime;s.buffer=BGB;s.loop=true;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.42,t+2);s.connect(g);g.connect(c.destination);s.start(t);BGS=s;BGG=g}catch(x){}}
function bgStop(sec){BGW=0;const s=BGS,g=BGG;BGS=null;BGG=null;if(!s||!SAC)return;try{const t=SAC.currentTime,v=g.gain.value;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(v,t);g.gain.setTargetAtTime(0,t,Math.max(.05,sec/3.2));s.stop(t+sec+.4)}catch(x){}}
function bgVis(on){if(!SAC||!BGS)return;try{on?SAC.resume():SAC.suspend()}catch(x){}}

function iqShow(k,d){const h=`<div>${esc(k)}<b>${esc(d)}</b></div>`;GQ.innerHTML=GQ.classList.contains("on")?GQ.innerHTML+h:h;GQ.classList.add("on");clearTimeout(GQ._t);GQ._t=setTimeout(()=>GQ.classList.remove("on"),3200)}
function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hsh(s){let h=2166136261;for(const c of String(s))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0}
const INKC={};
function imgL(u,cors){return new Promise((ok,ng)=>{const i=new Image();if(cors)i.crossOrigin="anonymous";i.onload=()=>ok(i);i.onerror=ng;i.src=u})}
const INKM={};function inkCnt(k,x0,y0,x1,y1){let m=INKM[k];if(!m){const b=atob(INK[k][11]);m=INKM[k]=new Uint8Array(b.length);for(let i=0;i<b.length;i++)m[i]=b.charCodeAt(i)}
const GW=36,GH=47,n=[0,0,0],i0=Math.floor(x0*GW),i1=Math.floor(x1*GW-1e-6),j0=Math.floor(y0*GH),j1=Math.floor(y1*GH-1e-6);for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)n[(i<0||j<0||i>=GW||j>=GH)?2:(m[(j*GW+i)>>2]>>(((j*GW+i)&3)*2))&3]++;return n}
function inkGet(key){const st=INK[key]||INK.enso;return INKC[key]||(INKC[key]=Promise.all([imgL(SB+TD+st[0]+".webp",1),imgL(SB+TD+st[1]+".png",1)]).catch(()=>null))}
function inkGL(cv,ims){let g=null;try{g=cv.getContext("webgl",{alpha:true,premultipliedAlpha:true,antialias:false})}catch(x){}if(!g)return null;
const sh=(t,src)=>{const o=g.createShader(t);g.shaderSource(o,src);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw 0;return o};
const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}"));
g.attachShader(pr,sh(g.FRAGMENT_SHADER,"precision mediump float;uniform sampler2D uI,uR;uniform float uP;varying vec2 v;void main(){vec3 c=texture2D(uI,v).rgb;float r=texture2D(uR,v).r,k=smoothstep(r-.045,r+.008,uP);gl_FragColor=vec4(c*vec3(.965,.95,.925)*k,max(c.r,max(c.g,c.b))*k);}"));
g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw 0;g.useProgram(pr);
const b=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),g.STATIC_DRAW);const a=g.getAttribLocation(pr,"a");g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
ims.forEach((im,i)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);
[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T].forEach(w=>g.texParameteri(g.TEXTURE_2D,w,g.CLAMP_TO_EDGE));g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);
g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im)});
g.uniform1i(g.getUniformLocation(pr,"uI"),0);g.uniform1i(g.getUniformLocation(pr,"uR"),1);const uP=g.getUniformLocation(pr,"uP");
const lose=g.getExtension("WEBGL_lose_context");
return{d:p=>{g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform1f(uP,p);g.drawArrays(g.TRIANGLE_STRIP,0,4)},x:()=>{try{lose&&lose.loseContext()}catch(e){}}}}
let IKF=0;const IFF="46ac17c122820ae2";function ikFont(){if(IKF)return;IKF=1;try{if(window.FontFace){const ff=new FontFace("MZ Intro",`url(${SB+TD+IFF}.woff2) format("woff2")`);ff.load().then(f=>document.fonts.add(f)).catch(()=>{})}}catch(x){}ftLoad("衡山毛筆").then(()=>{try{document.fonts.load("40px 'MZ Kouzan'",Object.values(CHR).map(c=>c[0]).join(""))}catch(x){}})}
if(INS.size){ikFont();INS.forEach(k=>{const c=CHR[k];if(c)inkGet(c[4])})}
function iqShow(k,d){ikFont();const h=`<div>${esc(k)}<b>${esc(d)}</b></div>`;GQ.innerHTML=GQ.classList.contains("on")?GQ.innerHTML+h:h;GQ.classList.add("on");clearTimeout(GQ._t);GQ._t=setTimeout(()=>GQ.classList.remove("on"),3200)}
function intro(o,next){const k=fnm(o.n)||o.n||"",c=CHR[k]||[o.d||o.n||"","","",""],sv=o.se!==undefined?({神楽:"k",幽玄:"y",なし:""}[o.se]??o.se):c[3],ti=o.k!==undefined?o.k:c[2],rd=o.r!==undefined?o.r:c[1],nm=o.d||c[0]||k;UNK.delete(k);
if(o.q||!MAIN.has(k)){next();return}
ikFont();
const tk0=tcOf(k),tc0=tk0&&!C.tc.includes(tk0)?C.tc.slice():null,tk=tcAdd(k);SPK=tk;tcPaint();
const img=tk?TC.querySelector(`img[data-n="${tk}"]`):null;let sd=0;
if(img){const lp=parseFloat(img.style.left)||50;sd=lp<50?-1:lp>50?1:(hsh(k)%2?1:-1)}
const Wc=FR.clientWidth,Hc=FR.clientHeight,dp=Math.min(2,window.devicePixelRatio||1);
const sk=INK[o.ink||c[4]]?(o.ink||c[4]):"enso",st=INK[sk],ar=st[2]/st[3],vd=st[6]===1;
const cx=sd===0?Wc*.5:sd>0?Wc*.27:Wc*.73,mxW=sd===0?Wc*.6:Wc*.47;
let sh=Math.min(Hc*.92,mxW/ar),sw=sh*ar;const sx=Math.max(Wc*.005,Math.min(Wc*.995-sw,cx-sw*st[4])),sy=Hc*.47-sh*st[5];
const ax=sx+sw*st[4],ay=sy+sh*st[5];
const gv=nm.split(" "),chars=gv.join("").length+(gv.length>1?.3:0),avail=sh*st[7];
const fs0=Math.max(16,Math.min(Hc*.105,avail/(chars+.75),vd?Math.min(st[4]-st[8],st[9]-st[4])*2*sw/2.5:9e9)),sl=(gv[gv.length-1]||nm).charAt(0);
const hx0=sd<0?Wc*.5:Wc*.006,hx1=sd>0?Wc*.5:Wc*.994,mix=(x0,y0,x1,y1)=>inkCnt(sk,(x0-sx)/sw,(y0-sy)/sh,(x1-sx)/sw,(y1-sy)/sh)[0];
const lay=f=>{const nh=f*1.04*chars,ss=f*.48,gh=nh+f*.2+ss,kf=Math.max(10,Math.min(Hc*.04,f*.36)),yf=Math.max(9,Math.min(Hc*.032,f*.3)),kh=[...ti].length*kf*1.26,yh=[...rd].length*yf*1.38,ny=ay-gh/2,mc=ny+nh/2,ky=mc-kh/2,yy=mc-yh/2,nmx=mix(ax-f*.52,ny,ax+f*.52,ny+nh);
let b=null;for(let g=f*.25;g<=f*2.4;g+=Math.max(1,f*.05)){const kx=ax+f/2+g,yx=ax-f/2-g-yf;if(kx+kf*1.15>hx1||yx-yf*.15<hx0)break;const ck=mix(kx-kf*.15,ky,kx+kf*1.15,ky+kh),cy=mix(yx-yf*.15,yy,yx+yf*1.15,yy+yh),c=(ck+cy)*10+(g-f*.25)/f*3;if(!b||c<b.c)b={c,kx,yx};if(!(ck+cy))break}
if(!b)b={c:999,kx:ax+f*.75,yx:ax-f*.75-yf};
return {fs:f,nh,ss,ny,kf,yf,ky,yy,ksX:Math.min(Wc*.99-kf,b.kx),yrX:Math.max(Wc*.01,b.yx),c:b.c+nmx*10}};
let L=lay(fs0),f=fs0,B=L.c;for(let i=1;i<=8&&f>16;i++){f=Math.max(16,f*.9);const L2=lay(f);if(L2.c+i<B){L=L2;B=L2.c+i}}
const {fs,nh,ss,ny,kf,yf,ky,yy,ksX,yrX}=L;
GI.hidden=false;GI.className="in";
GI.innerHTML=`<canvas aria-hidden="true" style="left:${sx}px;top:${sy}px;width:${sw}px;height:${sh}px"></canvas><div class="nw" style="left:${ax-fs*.52}px;top:${ny}px;font-size:${fs}px">${gv.map(esc).join("<i></i>")}</div><div class="sl" aria-hidden="true" style="left:${ax-ss/2}px;top:${ny+nh+fs*.2}px;width:${ss}px;height:${ss}px;font-size:${ss*.72}px">${esc(sl)}</div><div class="ks" style="left:${ksX}px;top:${ky}px;font-size:${kf}px">${esc(ti)}</div><div class="yr" style="left:${yrX}px;top:${yy}px;font-size:${yf}px">${esc(rd)}</div><div class="tp">タップで進む ▼</div>`;
GI.setAttribute("role","status");GI.setAttribute("aria-label",`${ti} ${nm}（${rd}）`);
const cv=GI.querySelector("canvas");cv.width=Math.round(sw*dp);cv.height=Math.round(sh*dp);
MW.classList.add("hid");NX.hidden=true;FR.classList.add("ino");GR.className="ir";
if(img){TC.style.setProperty("--il",sd>0?"73%":"27%")}
TC.querySelectorAll("img").forEach(e=>{const u=!!tk&&e.dataset.n===tk;e.classList.toggle("up",u);e.classList.toggle("dim",!u)});
requestAnimationFrame(()=>requestAnimationFrame(()=>{GI.classList.add("on");GR.classList.add("on")}));
const dur=st[10]||1.1,st0=performance.now();
inkGet(sk).then(ims=>{if(!ims||!INB||INB.cv!==cv)return;let R=null;try{R=inkGL(cv,ims)}catch(x){R=null}
if(R){INB.x=R.x;if(RM){R.d(2);return}const lp=now=>{if(!INB||INB.cv!==cv)return;const t=(now-st0)/1000-.12,q=Math.max(0,Math.min(1.25,t/dur));R.d(q<1?(1-Math.pow(1-q,2.2))*1.02:1.02+(q-1)*.4);if(t<dur*1.3+.2)INB.f=requestAnimationFrame(lp)};INB.f=requestAnimationFrame(lp);return}
const x=cv.getContext("2d");cv.style.mixBlendMode="screen";const fade=now=>{if(!INB||INB.cv!==cv)return;const t=Math.min(1,(now-st0)/700);x.clearRect(0,0,cv.width,cv.height);x.globalAlpha=t;x.drawImage(ims[0],0,0,cv.width,cv.height);if(t<1)INB.f=requestAnimationFrame(fade)};INB.f=requestAnimationFrame(fade)});
sePlay(sv);
INB={next,t0:performance.now(),tc0,cv,f:0};INB.tp=setTimeout(()=>GI.classList.add("tap"),1800);if(AU)INB.at=setTimeout(introEnd,4600)}
function inClean(b){if(b){clearTimeout(b.tp);clearTimeout(b.at);if(b.f)cancelAnimationFrame(b.f);if(b.x)setTimeout(b.x,450)}
TC.querySelectorAll("img").forEach(e=>e.classList.remove("up","dim"));FR.classList.remove("ino");MW.classList.remove("hid")}
function introStop(){if(!INB&&GI.hidden)return;const b=INB;INB=null;inClean(b);if(b&&b.tc0){C.tc=b.tc0;tcPaint()}GI.hidden=true;GI.innerHTML="";GI.className="in";GR.className="ir"}
function introEnd(){if(!INB)return;const b=INB;INB=null;inClean(b);GI.classList.add("out");GR.classList.remove("on");
if(b.tc0){const tk=b.tc0;TC.querySelectorAll("img").forEach(e=>{if(!tk.includes(e.dataset.n))e.classList.add("dim")})}
setTimeout(()=>{if(INB)return;if(b.tc0){C.tc=b.tc0;tcPaint()}GI.hidden=true;GI.innerHTML="";GI.className="in";GR.className="ir"},420);b.next()}
const TTF={"kiri":["f5500eabfddf07d7","818dfa881523c562","b4ef049f3bd83c4a","fa8c9a6fb8b44d59","602f55e5c587b0be"],"hiru":["cf27bfac04f2abe2","1fbc6837a53fc9b5","250399b52c3053b6","7fa1a3aac5cde7c4","590703b9c046c6f2"],"kaji":["1eaf6d0ed5050f31","503036ff0cd578d5","6424c94547c7d982","fae2b12c2c6cd415","c84908b0bd00b228"]},TTM={"kiri":{"t":[0.2877,0.5724,0.6529,0.8838],"b":[0.3258,0.5838,0.6342,0.66]},"hiru":{"t":[0.2877,0.5733,0.6495,0.8838],"b":[0.3251,0.5848,0.6075,0.661]},"kaji":{"t":[0.2877,0.5762,0.6495,0.8838],"b":[0.3131,0.58,0.6422,0.661]}};let TTD=0,TTH=null,TTQ=null;
function ttLoad(cb){if(window.MZTitle)return cb(1);if(TTQ){TTQ.push(cb);return}TTQ=[cb];const sc=document.createElement("script");let ok=0;const fin=v=>{if(ok)return;ok=1;const q=TTQ;TTQ=null;q.forEach(f=>f(v))};sc.src=SB+"game/title.js";sc.onload=()=>fin(window.MZTitle?1:0);sc.onerror=()=>fin(0);setTimeout(()=>fin(window.MZTitle?1:0),8000);document.head.appendChild(sc)}
function title(v,next){const el=$("gtt");el.hidden=false;FR.classList.add("tto");let gone=0;const done=()=>{if(gone)return;gone=1;const h=TTH;TTH=null;el.classList.add("out");setTimeout(()=>{if(h)h.stop();el.hidden=true;el.innerHTML="";el.className="";FR.classList.remove("tto")},650);next()};
ttLoad(ok=>{if(gone)return;if(!ok){gone=1;el.hidden=true;FR.classList.remove("tto");next();return}const f=(TTF[v]||TTF.kiri).map(h=>SB+TD+h+".webp");
const vv=TTF[v]?v:"kiri";TTH=window.MZTitle(el,{v:vv,f,mt:TTM[vv],onStart:done,onLoad:()=>send("ロード"),au:{bgm:()=>!!BGON,setBgm:on=>{BGON=on?1:0;try{localStorage.setItem("mzbgm",BGON?"1":"0")}catch(x){}if(BGON)bgPlay();else bgStop(1)},play:()=>bgPlay(),stop:sec=>bgStop(sec),sfx:id=>sePlay(id),vis:on=>bgVis(on),prep:()=>{acNew();seLoad();bgLoad()}},se:()=>!!SEON,setSe:on=>{SEON=on?1:0;try{localStorage.setItem("mzse",SEON?"1":"0")}catch(x){}GS.classList.toggle("on",!!SEON);if(SEON)seCtx()},yk:()=>!!YK,setYk:on=>{if(!!YK===on)return;YK=on?1:0;saveYK();layout();setTimeout(()=>{if(TTH&&TTH.refit)TTH.refit()},40)}})})}
function start(){introStop();UNK=unk0();clearInterval(tm);clearTimeout(at_);OV="";ovPaint();dzStop();cs=null;ended=false;si=-1;pq=[];pi=0;LOG.length=0;SPK="";C=Object.assign({},ST0);if(first){C.tc=[];C.bg="";C.fx=""}
const s0=S0[0];if(s0&&typeof s0==="object"&&!Array.isArray(s0)){C=Object.assign(C,s0);if(s0.tc!==undefined)C.tc=[].concat(s0.tc).map(tcOf).filter(Boolean);si=0}
bid="__";paint();const go=()=>{const dd=D.door||(s0&&typeof s0==="object"&&s0.door);if(dd)door(dd,()=>adv());else adv()};if(D.title&&!TTD){TTD=1;title(String(D.title),go)}else go()}
const AN=[["謹啓",""],["御津家先代当主　御津正忠儀　去る七月十七日に永眠いたしました",""],["葬儀は近親者のみにて相済ませましたが　来る九月三日　四十九日にあたり",""],["御津島の本邸にて本葬を相営みます",""],["当家当主の葬儀には　御津の血を引く方々に残らず御参列いただくのが",""],["島の古くからの習わしでございます",""],["つきましては　正忠の双子の兄　正晴が天塚家に婿入りいたしました御縁により",""],["天塚様にもぜひ御参列賜りたく　謹んで御案内申し上げます",""],["なお　時化による欠航に備え　九月一日までに御来島くださいますよう",""],["お願い申し上げます",""],["敬具","text-align:end;margin-left:10px"],["昭和三十二年八月","text-indent:2em"],["長崎県南松浦郡御津島町　喪主　御津朔臣","text-align:end;margin-left:10px"],["天塚様","font-size:14px"]];
const M={name:"御津島",base:"本邸",ct:[170,156,92,28,-37],c:[[300,22],[312,34],[306,52],[296,66],[300,80],[290,94],[296,108],[284,122],[290,136],[276,146],[262,148],[254,156],[262,166],[278,172],[282,186],[266,194],[248,196],[232,206],[222,224],[210,246],[198,258],[190,248],[192,228],[178,218],[160,226],[142,222],[128,236],[112,232],[100,246],[84,244],[72,256],[58,250],[48,258],[36,248],[42,236],[30,226],[40,214],[52,208],[58,194],[74,190],[82,176],[96,182],[104,168],[118,166],[114,152],[126,146],[140,140],[150,126],[164,124],[170,108],[186,102],[196,88],[212,84],[220,70],[236,72],[246,60],[260,56],[268,42],[284,38],[290,26]],
i:[[16,236,4],[22,262,5],[56,272,4],[14,204,3],[324,54,4],[322,14,3],[96,262,3],[34,280,3]],
w:[0.3,-0.2,0.5,0.1,-0.4,0.2,0.6,-0.1,0,-0.5,0.4,0.2,-0.3,0.5,-0.2,0.1,0.3,-0.4],
ar:{d:"M128 138 L40 41",h:"M40 41 l2.4 7.6 M40 41 l7.4 3.1",t:"船で半日",x:92,y:82,k:1},
cl:"M100 240 L86 238 L72 248 L60 243 L50 250 L44 242 L40 230 L48 218 M306 36 L301 50 L292 62",
rd:"M232 108 C240 130 238 150 232 172 M232 108 L236 80 M236 80 C256 62 280 50 298 38 M236 120 L272 118 M232 172 L248 154 M232 172 L270 182 M232 172 L208 190 M208 190 L152 212 M208 190 C210 210 206 228 202 244",
hs:"M238 178 h4 v4 h-4 z M222 180 h4 v4 h-4 z M240 162 h4 v4 h-4 z M244 142 h4 v4 h-4 z M160 216 h4 v4 h-4 z M142 210 h4 v4 h-4 z",
pl:[["御津家本邸",232,108,232,96,"middle","御津家の屋敷。敷地に母屋、離れ、蔵、墓所がある。",0],["北の浜",236,80,224,66,"end","本邸の北にある浜。",1],["灯台",298,38,316,42,"start","北東の岬の先に立つ灯台。",2],["東御津",272,118,282,122,"start","東御津の屋敷。",1],["港",248,154,258,158,"start","東の入り江の奥の港。漁協、網元の家、宿がある。",1],["集落",232,172,222,176,"end","商店街、郵便局、診療所、駐在所、学校、公民館がある。",1],["洋館",270,182,286,188,"start","海の見える洋館。",1],["寺",208,190,198,194,"end","御津家の菩提寺。",1],["御前神社",202,244,212,250,"start","南に突き出た岬の先の御津御前神社。",2],["南の集落",152,212,152,200,"middle","南御津の屋敷がある集落。",2],["御墓島",34,34,44,38,"start","北西の沖にある御津家の島。墓と屋敷、離れ、社がある。御津家の船でしか渡れず、半日かかる。",-1]],
h:[["西の断崖",66,236,74,228,"島の南西の端の断崖。",2],["山の奥",168,156,176,160,"島の真ん中の山の奥。",2]]};
const M2={name:"御墓島",base:"屋敷",ct:[168,112,86,40,-12],
c:[[58,104],[78,78],[104,58],[136,44],[168,34],[200,30],[228,34],[250,40],[262,50],[252,64],[264,80],[288,72],[304,86],[310,112],[304,140],[292,166],[274,190],[250,208],[226,224],[204,240],[182,248],[160,248],[138,242],[116,230],[94,212],[74,190],[56,164],[44,138],[46,118]],
i:[[306,36,3],[320,120,4],[24,150,3],[52,252,4]],
w:[0.3,-0.2,0.5,0.1,-0.4,0.2,0.6,-0.1,0,-0.5,0.4,0.2,-0.3,0.5,-0.2,0.1,0.3,-0.4],
ar:{d:"M266 206 L316 262",h:"M316 262 l-2.3 -7.7 M316 262 l-7.4 -3.2",t:"南東の沖へ　御津島（船で半日）",x:334,y:282,a:"end"},
cl:"M100 60 L128 46 L160 36 L196 32 L230 36",
rd:"M172 236 C168 216 158 196 150 180 M150 172 C158 140 172 108 182 82 M156 174 C182 168 204 164 220 160 M144 172 C124 160 104 146 92 136 M178 78 C160 72 140 68 124 66 M186 78 C212 74 236 70 254 68",
hs:"M156 181 h10 v7 h-10 z M228 163 h5 v5 h-5 z M188 84 h6 v4 h-6 z M96 138 h4 v4 h-4 z",
pl:[["屋敷",150,176,132,186,"end","御津家の屋敷。皆が泊まる。電話が一本だけある。",0],["離れ",222,158,230,154,"start","屋敷の東の林の中の離れ。古井戸がある。",1],["墓",90,132,82,136,"end","西の高台にある御津家の墓所。納骨堂がある。",1],["社",182,78,194,90,"start","北の崖の上の社。屋敷から石段で上がる。",1],["崖",124,66,116,82,"end","社の西の、海に切り立った崖の上。",1],["船着き場",172,238,178,222,"start","島の南の船着き場。御津島からの船が着く。",1]],
h:[["入り江",256,68,272,60,"社の裏の入り江。崖の陰になっていて、上からは見えない。",1],["崖下",146,44,104,40,"社の建つ崖の真下の岩場。",1]]};
const CH={m:[["jo","序章","依頼","序章"],["c1","第一章","上陸"],["b1","分岐点1","最初の夜","分岐点1"],["c2","第二章","本葬"],["c3","第三章","覡舞"],["b2","分岐点2","一緒か、別行動か","分岐点2"],["b3","分岐点3","覡舞の夜","分岐点3"],["c4","第四章","嵐"],["c5","第五章","施主"]],
br:{jo:[["r9","後を追う",""]],c2:[["g4","ハーレムルート","e30H e42N"]],b2:[["k1","一緒にいる"],["k2","そのまま一緒","",1],["k3","散り散り","",1],["k4","別行動"]],b3:[["g1","個人ルート"],["r1","千葉夜","e1G e2N e3B e32S",1],["r2","朔臣","e4G e5N e31B e33S",1],["r3","椿","e6G e7N e8B e43B e34S",1],["r4","礼人","e9G e10N e11B e35S",1],["r5","紫乃丞","e12G e13N e14B e36S",1],["r6","光","e15G e16N e17B e37S",1],["r7","景臣","e18G e19N e20B e38S",1],["r8","夜一郎","e21G e22N e23B e39S",1],["g2","ルート分岐無し","e24T e25L e26B"],["g3","真相ルート","e40R e41B",1]]},
o:[["複数落とし","e27G e28G e29G"],["共通","x1B x2B x3B x4B x5B x6B x7B x8B"]]};
const TY={G:["G","GOOD","#1D9E75"],N:["N","NORMAL","#378ADD"],B:["B","BAD","#E24B4A"],S:["惨","惨劇","#A32D2D"],R:["T","TRUE","#BA7517"],T:["探","探偵","#888780"],L:["NL","NL","#7F77DD"],H:["H","HAREM","#D4537E"]};
const FN={千葉夜:["Klee One",400,"#042C53","#FAEEDA"],赤薙:["Klee One",600,"#2C2C2A","#FAEEDA"],七坂:["Yusei Magic",400,"#185FA5","#FAEEDA"],朔臣:["Yuji Syuku",400,"#2C2C2A","#F1EFE8"],椿:["Yuji Mai",400,"#2C2C2A","#F1EFE8"],紫乃丞:["Yuji Boku",400,"#2C2C2A","#F1EFE8"],礼人:["Kaisei HarunoUmi",400,"#633806","#FAEEDA"],光:["Yomogi",400,"#0C447C","#FAEEDA"],夜一郎:["MZ Kiloji",400,"#26215C","#FAEEDA"],景臣:["MZ Soseki",400,"#444441","#F1EFE8"],"":["MZ Seto",400,"#2C2C2A","#FAEEDA"]};
const PR=["Shippori Mincho",400,"#2C2C2A","#F1EFE8"];
const stl=p=>{const b=p.k==="annai"?FN.千葉夜:p.k==="tegami"?(FN[p.by]||FN[""]):PR;return p.ft&&FT[p.ft]?[FT[p.ft][0],400,b[2],b[3]]:b};
const txt=p=>p.k==="annai"?AN.map(c=>c[0]).join(""):p.t;
let V="",IT=-1,NT="clue",MP="",SEL="",EN="";
function fonts(){const u={};(D.inv||[]).forEach(x=>{if(!x.paper)return;const s=stl(x.paper),k=s[0]+"|"+s[1];u[k]=(u[k]||"")+txt(x.paper)});Object.entries(u).forEach(([k,t])=>{const [f,w]=k.split("|");if(FTN[f]){ftLoad(FTN[f]);return}const l=document.createElement("link");l.rel="stylesheet";l.href=`https://fonts.googleapis.com/css2?family=${f.replace(/ /g,"+")}${w==="400"?"":":wght@"+w}&text=${encodeURIComponent([...new Set(t)].join(""))}&display=swap`;document.head.appendChild(l)})}
function paper(p){const A=p.k==="annai",Z=p.k==="zaijo",s=stl(p),cs=A?AN:p.t.split("／").map((c,i)=>[c,Z&&!i?"font-size:17px;margin-left:6px":""]);
return `<div style="display:flex;justify-content:center;margin-bottom:10px"><div class="paper" style="font-family:'${s[0]}',var(--gmf);font-weight:${s[1]};font-size:${A?13:15}px;line-height:${A?1.65:2};height:${A?500:420}px;padding:${A?"16px 10px":"24px 18px"};background:${s[3]};color:${s[2]}">${cs.map(c=>`<p style="${c[1]}">${c[0]}</p>`).join("")}</div></div>`}
function inv(){if(IT<0)return (D.inv||[]).map((x,i)=>`<div class="li" data-k="${i}"><div class="row"><span>${x.n}${x.key?'<span class="tag">大事</span>':""}</span><span class="s">${x.num||""}</span></div></div>`).join("")||'<div class="s">何も持っていない。</div>';
const x=D.inv[IT];return `${x.paper?paper(x.paper):""}<div style="font-weight:500">${x.n}${x.key?'<span class="tag">大事</span>':""}</div><div class="s" style="margin-bottom:10px">${x.d}</div><div class="tb" style="margin:0"><button type="button" data-s="【使う】${x.n}">使う ↗</button>${x.thrust?`<button type="button" data-s="【つきつける】${x.n}">つきつける ↗</button>`:""}<button type="button" data-back="1">戻る</button></div>`}
function note(){const a=((D.note||{})[NT]||[]).filter(x=>NT!=="who"||nmD(x[0])!=="？？？");let h=`<div class="tb">${[["clue","手がかり"],["who","人物"],["word","用語"]].map(([k,l])=>`<button type="button" data-nt="${k}" class="${NT===k?"on":""}">${l}</button>`).join("")}</div>`;
if(!a.length)return h+'<div class="s">まだ何もない。</div>';
return h+a.map(x=>NT==="clue"?`<div class="li">${x[1]?'<span class="new">新</span>':""}${x[0]}</div>`:`<div class="li"><div class="row"><span style="font-weight:500">${x[0]}</span>${typeof x[2]==="number"?`<span class="s">最後に会った時 ${x[2]}％</span>`:""}</div>${typeof x[2]==="number"?`<div class="bar"><span style="width:${cp(x[2])}%;background:#ED93B1"></span></div>`:""}<div class="s">${x[1]}</div></div>`).join("")}
function smo(p){const n=p.length,m=(a,b)=>[((a[0]+b[0])/2).toFixed(1),((a[1]+b[1])/2).toFixed(1)];let s=m(p[n-1],p[0]),d=`M${s[0]} ${s[1]}`;for(let i=0;i<n;i++){const k=m(p[i],p[(i+1)%n]);d+=`Q${p[i][0]} ${p[i][1]} ${k[0]} ${k[1]}`}return d+"Z"}
function ctr(G,k){const [cx,cy,rx,ry,dg]=G.ct,a=dg*Math.PI/180,p=[];for(let i=0;i<18;i++){const t=i/18*2*Math.PI,f=1+G.w[i]*0.12,x=rx*k*f*Math.cos(t),y=ry*k*f*Math.sin(t);p.push([+(cx+x*Math.cos(a)-y*Math.sin(a)).toFixed(1),+(cy+x*Math.sin(a)+y*Math.cos(a)).toFixed(1)])}return smo(p)}
const hit=(x,y,lx,ly,an,w)=>{const a=an==="middle"?lx-w/2:an==="end"?lx-w:lx,x0=Math.min(x-12,a),y0=Math.min(y-12,ly-11);return `<rect x="${x0}" y="${y0}" width="${Math.max(x+12,a+w)-x0}" height="${Math.max(y+12,ly+4)-y0}" style="fill:transparent"/>`};
function map(){if(!D.map||!D.map.island)return '<div class="s">まだ島に渡っていない。</div>';
const G=D.map.island===2?M2:M,rv=D.map.reveal||[],ok=D.map.oku|0,OK=p=>p[0]!=="御墓島"||ok>1?p:ok?[...p.slice(0,6),"北西の沖にある御津家の島。御津家の船でしか渡れず、半日かかる。",-1]:["？？？",...p.slice(1,6),"まだ分かりません。",-1];
let s=`<svg viewBox="0 0 340 290" width="100%" role="img" aria-label="${G.name}の地図"><path d="${smo(G.c)}" style="fill:var(--bg-neutral);stroke:var(--border-stronger);stroke-width:1"/>`;
G.i.forEach(([x,y,r])=>s+=`<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--bg-neutral);stroke:var(--border-stronger);stroke-width:1"/>`);
if(G.ar){s+=`<path d="${G.ar.d}" style="fill:none;stroke:var(--text-muted);stroke-width:1;stroke-dasharray:6 4"/><path d="${G.ar.h}" style="fill:none;stroke:var(--text-muted);stroke-width:1"/>`;if(!G.ar.k||ok)s+=`<text x="${G.ar.x}" y="${G.ar.y}" text-anchor="${G.ar.a||"start"}" style="font-size:11px;fill:var(--text-muted)">${G.ar.t}</text>`}
[1,0.66,0.33].forEach(k=>s+=`<path d="${ctr(G,k)}" style="fill:none;stroke:var(--border-strong);stroke-width:0.8"/>`);
s+=`<path d="${G.cl}" style="fill:none;stroke:var(--text-secondary);stroke-width:2;stroke-dasharray:1 2"/><path d="${G.rd}" style="fill:none;stroke:var(--text-muted);stroke-width:1;stroke-dasharray:3 2"/><path d="${G.hs}" style="fill:var(--text-muted)"/>`;
G.pl.map(OK).forEach(([n,x,y,lx,ly,an])=>{const h=n===D.map.here;s+=`<g data-p="${n}">${hit(x,y,lx,ly,an,n.length*11)}<circle cx="${x}" cy="${y}" r="${h?5:3.5}" style="fill:${h?"var(--fill-accent)":"var(--surface-2)"};stroke:${h?"var(--fill-accent)":"var(--text-secondary)"};stroke-width:1.2"/><text x="${lx}" y="${ly}" text-anchor="${an}" style="font-size:11px;fill:${h?"var(--text-accent)":"var(--text-primary)"}">${n}</text></g>`});
G.h.forEach(([n,x,y,lx,ly])=>{const l=rv.includes(n)?n:"？？？";s+=`<g data-p="${n}">${hit(x,y,lx,ly,"start",l.length*11)}<circle cx="${x}" cy="${y}" r="3.5" style="fill:none;stroke:var(--text-muted);stroke-width:1;stroke-dasharray:2 1.5"/><text x="${lx}" y="${ly}" style="font-size:11px;fill:var(--text-muted)">${l}</text></g>`});
s+="</svg>";
if(!MP)return s+'<div class="s">場所をタップすると、説明と移動のボタンが出る。</div>';
const a=G.pl.map(OK).find(x=>x[0]===MP),b=G.h.find(x=>x[0]===MP);
if(b&&!rv.includes(MP))return s+'<div class="s" style="margin-top:8px">まだ分からない場所。</div>';
const ds=a?a[6]:b[5],qq=G.pl.find(x=>x[0]===D.map.here)||G.h.find(x=>x[0]===D.map.here),r=a||b,t0=a?a[7]:b[6],tm2=t0<0||!qq?t0:D.map.island===2?1:MP==="山の奥"||D.map.here==="山の奥"?2:(d=>d<=90?1:d<=220?2:3)(Math.hypot(qq[1]-r[1],qq[2]-r[2])),hr=MP===D.map.here,w=(D.map.who||{})[MP];
return s+`<div style="margin-top:8px"><div style="font-weight:500">${MP}</div><div class="s">${ds}</div><div style="font-size:13px">会えるかもしれない人：${w||"分からない"}</div>${hr?'<div style="font-size:13px">今ここにいる</div>':tm2>0?`<div style="font-size:13px">${qq?"今いる場所":G.base}からの移動：時間帯が${tm2}つ進む</div>`:""}${hr||tm2<0?"":`<button type="button" data-s="【移動】${MP}" style="margin-top:8px">ここへ行く ↗</button>`}</div>`}
function chart(){const Cc=D.chart||{now:"",pass:[],seen:{}},ps=new Set(Cc.pass),sn=Cc.seen||{},TX0=12,TH=40,BX=142,RH=22,EX=256,mu="var(--text-muted)",pr="var(--text-primary)";
const tw=t=>[...t].reduce((a,c)=>a+(c.charCodeAt(0)>255?13:7.5),0);
const ln=(x1,y1,x2,y2,on)=>`<path d="M${x1} ${y1}L${x2} ${y2}" style="fill:none;stroke:${on?"var(--text-secondary)":"var(--border-strong)"};stroke-width:${on?1.5:1}${on?"":";stroke-dasharray:3 3"}"/>`;
const chip=(e,x,y)=>{const id=e.slice(0,-1),t=TY[e.slice(-1)],v=sn[id];return `<g data-e="${id}"><rect x="${x-1}" y="${y-11}" width="20" height="22" style="fill:transparent"/><rect x="${x}" y="${y-7}" width="18" height="14" rx="3" style="fill:${v?t[2]:"none"};stroke:${t[2]};stroke-width:${EN===id?2.4:1}"/><text x="${x+9}" y="${y+3.5}" text-anchor="middle" style="font-size:${t[0].length>1?8:9}px;fill:${v?"#fff":t[2]}">${t[0]}</text></g>`};
let s="",y=16,py=null,bot=0,cur="",all=[];
CH.m.forEach(([id,nm,tt,rs])=>{const p=ps.has(id),nw=Cc.now===id,ok=p&&rs&&!nw,bl=CH.br[id],L=p?nm:"？？？",col=nw?"var(--fill-accent)":p?pr:"var(--border-strong)";
if(nw)cur=`${nm}「${tt}」`;if(py!==null)s+=ln(TX0,py+7,TX0,y-7,p);
const mk=id[0]==="b"?`<path d="M${TX0} ${y-6}L${TX0+6} ${y}L${TX0} ${y+6}L${TX0-6} ${y}Z" style="fill:${p?col:"var(--surface-2)"};stroke:${col};stroke-width:1.2"/>`:`<circle cx="${TX0}" cy="${y}" r="5" style="fill:${p?col:"var(--surface-2)"};stroke:${col};stroke-width:1.2"/>`;
s+=`<g${ok?` data-c="${id}"`:""}>${ok?`<rect x="0" y="${y-12}" width="${Math.max(30+tw(L),30+tw(tt)*0.85+22)}" height="34" style="fill:transparent"/>`:""}${nw?`<circle cx="${TX0}" cy="${y}" r="9" style="fill:none;stroke:var(--fill-accent);stroke-width:1"/>`:""}${mk}<text x="24" y="${y+4.5}" style="font-size:13px;fill:${p?pr:mu}${SEL===id?";text-decoration:underline":""}">${L}</text>${p?`<text x="22" y="${y+19}" style="font-size:11px;fill:var(--text-secondary)">「${tt}」</text>`:""}</g>`;
let ny=y+TH;
if(bl){const on=bl.some(r=>ps.has(r[0]));s+=ln(24+tw(L)+6,y,BX,y,on);let yy=y,mainY=y;
bl.forEach(([rid,rn,es,sub])=>{const rp=ps.has(rid),lx=sub?BX+28:BX+12;
if(sub){s+=ln(BX+16,yy-RH+6,BX+16,yy,rp)+ln(BX+16,yy,BX+24,yy,rp)}else{if(yy>y)s+=ln(BX,mainY,BX,yy,rp);s+=ln(BX,yy,BX+8,yy,rp);mainY=yy}
s+=`<text x="${lx}" y="${yy+4}" style="font-size:12px;fill:${rp?pr:mu}">${rp?rn:"？？？"}</text>`;
if(es){const qs=es.split(" "),x0=Math.min(EX,322-(qs.length-1)*21);qs.forEach((e,k)=>{s+=chip(e,x0+k*21,yy);all.push(e)})}
yy+=RH});
if(id==="b3")bot=Math.max(bot,yy);else ny=Math.max(ny,yy+10)}
py=y;y=ny});
y=Math.max(y-TH+24,bot+8);
s+=`<text x="0" y="${y+8}" style="font-size:11px;fill:var(--text-secondary)">そのほかのエンド</text>`;y+=28;
CH.o.forEach(([n,es])=>{s+=`<text x="0" y="${y+4}" style="font-size:12px;fill:${pr}">${n}</text>`;es.split(" ").forEach((e,k)=>{s+=chip(e,96+k*21,y);all.push(e)});y+=24});
const fdd=x=>{for(const b of Object.values(CH.br))for(const r of b)if(r[2]&&r[2].split(" ").includes(x))return ps.has(r[0])?r[1]:"？？？";for(const o of CH.o)if(o[1].split(" ").includes(x))return o[0];return ""};
const ee=all.find(e=>e.slice(0,-1)===EN),sm_=CH.m.find(m=>m[0]===SEL);
return `<div class="row" style="margin-bottom:6px"><span class="s">いまここ：${cur||"？？？"}</span><span class="s">見たエンド ${Object.keys(sn).length}／${all.length}</span></div><svg viewBox="0 0 340 ${y}" width="100%" role="img" aria-label="ストーリーチャート">${s}</svg>${sm_?`<button type="button" data-s="チャート：${sm_[3]}からやり直す" style="margin-top:8px;font-size:13px">${sm_[1]}「${sm_[2]}」からやり直す ↗</button>`:""}${ee?`<div style="font-size:13px;margin-top:8px">${sn[EN]||`${TY[ee.slice(-1)][1]} END ・ まだ見ていない`}<span class="s">（${fdd(ee)}）</span></div>`:""}<div style="display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:10px">${Object.values(TY).map(t=>`<span class="s" style="display:inline-flex;align-items:center;gap:4px"><span style="display:inline-block;min-width:14px;padding:0 2px;line-height:12px;font-size:8px;text-align:center;border:1px solid ${t[2]};color:${t[2]};border-radius:3px">${t[0]}</span>${t[1]}</span>`).join("")}</div><div class="s" style="margin-top:6px">塗りつぶしは見たエンド。エンドをタップすると名前が出る。序章と分岐点はタップすると、そこからやり直せる。</div>`}
function stat(){const TM="朝昼夕夜",ti=(()=>{for(const c of [...(D.when||"")].reverse()){const i=TM.indexOf(c);if(i>=0)return i}return -1})();
let h=`<div class="tl" style="--k:${Math.max(0,ti)}">${[...TM].map((c,i)=>{const qx=i?i>2?1:-1:0,v=D.call&&qx>=0?D.call[qx]:null,e=(D.ev||[]).filter(x=>x[0]===c).map(x=>x[1]).join("・");return `<div class="${i<ti?"p":i===ti?"n":""}"><u>${c}</u><b></b>${v==null?"":`<i class="ti ti-phone${["","-check","-x"][v]}" style="color:var(--text-${["muted","success","danger"][v]})" role="img" aria-label="${["朝九時","夜八時"][qx]}の電話：${["まだ","かけた","かけられなかった"][v]}"></i>`}${e?`<em>${e}</em>`:""}</div>`}).join("")}</div>`;
if(D.cond)h+=`<div style="font-size:13px;color:var(--text-danger);margin-bottom:6px"><i class="ti ti-alert-triangle" aria-hidden="true"></i> ${D.cond}</div>`;
if(typeof D.rumor==="number"){const r=D.rumor,d=dv(D.rdiff);h+=`<div class="row"><span class="s">疑い</span><span class="s">${r}／5${d?` <span class="df" style="color:var(--text-${d>0?"danger":"success"});background:var(--bg-${d>0?"danger":"success"})">${D.rdiff}</span>`:""}</span></div><div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:3px;margin:4px 0 8px">${[1,2,3,4,5].map(k=>`<span style="height:6px;border-radius:2px;background:${k>r?"var(--bg-neutral)":k>3?"#E24B4A":"#BA7517"}"></span>`).join("")}</div>`}
const tg=PP.filter(p=>p.like!==undefined),ot=PP.filter(p=>p.like===undefined);
h+=`<div class="sec" style="margin-top:4px">この場にいる人</div>`+tg.map(p=>{const d=dv(p.diff),a=p.like-d,c=cp(p.like),z=Math.max(Math.abs(c-cp(a)),2),s=d>0?Math.max(0,c-z):c,e=Math.min(100,s+z);return `<div class="li"><div class="row"><span style="font-weight:500">${nmD(p.n)}</span><span style="font-size:13px">好感度 ${p.like}％${p.diff?` <span class="df" style="color:var(--text-${d>0?"success":"danger"});background:var(--bg-${d>0?"success":"danger"})">${p.diff}％</span>`:""}</span></div><div class="bar"><span style="width:${d>0?s:c}%"></span>${d?`<b style="left:${s}%;width:${e-s}%;background:${d>0?"#F4C0D1":"#F09595"}"></b>`:""}</div><div class="s">${p.look||""}</div></div>`}).join("");
if(ot.length)h+=`<div style="font-size:13px${tg.length?";padding-top:8px;border-top:0.5px solid var(--border)":""}">${ot.map(p=>nmD(p.n)).join("　")}</div>`;
if(!PP.length)h+='<div class="s">誰もいない。</div>';return h}
function logp(){return LOG.length?`<div class="lg">${LOG.map(([n,t])=>`<div>${n?`<b>${n}</b>`:""}${t}</div>`).join("")}</div>`:'<div class="s">まだ何も読んでいない。</div>'}
function panelHTML(){return V==="map"?map()+`<div style="margin-top:10px"><a href="${EZU}" style="font-size:13px;color:var(--text-accent);text-decoration:none"><i class="ti ti-photo" aria-hidden="true"></i> 絵地図を開く <i class="ti ti-external-link" aria-hidden="true"></i></a></div>`:V==="inv"?inv():V==="note"?note():V==="stat"?stat():V==="log"?logp():V==="chart"?chart():""}
function pnl(){if(OV==="menu")ovPaint()}
let EZU="https://claude.ai/artifact/TJSj4LELMgmom9ySFuxiFu";
{const EZ={御津家本邸:"honke",北の浜:"kitahama",灯台:"toudai",東御津:"higashi",港:"minato",集落:"shuraku",洋館:"yokan",寺:"tera",御前神社:"gozen",南の集落:"minami",西の断崖:"dangai",山の奥:"yamaoku",屋敷:"yashiki",離れ:"hanare",墓:"haka",社:"yashiro",崖:"gake",船着き場:"funa",入り江:"irie",崖下:"gakeshita"},HB=["西の断崖","山の奥","入り江","崖下"],m=D.map||{},rv=m.reveal||[],hx=t=>[...new TextEncoder().encode(t)].map(b=>b.toString(16).padStart(2,"0")).join("");EZU=`https://claude.ai/artifact/TJSj4LELMgmom9ySFuxiFu#${m.island===2?"okutsu":"mitsu"}-${EZ[m.here]||"none"}-r${HB.reduce((a,n,i)=>rv.includes(n)?a|1<<i:a,0)}-k${m.oku|0}${Object.entries(m.who||{}).filter(([k,v])=>EZ[k]&&v).map(([k,v])=>`-${EZ[k]}x${hx(String(v))}`).join("")}`}
if(typeof D.rumor==="number"){const su=$("gsu");su.hidden=false;su.innerHTML=`疑い ${[1,2,3,4,5].map(k=>`<u style="${k<=D.rumor?`background:${k>3?"#E24B4A":"#D9A441"}`:""}"></u>`).join("")}`;if(D.rumor>=4)FR.classList.add("w4");if(D.rumor>=5)FR.classList.add("w5")}
R.addEventListener("click",e=>{const t=e.target.closest("[data-so],[data-sg],[data-sn],[data-s],[data-v],[data-k],[data-back],[data-nt],[data-p],[data-c],[data-e],[data-r],[data-yk],[data-ov],#gau,#gsk,#ghm,#gse");
if(e.target.closest(".dz")||e.target.closest("#gtt"))return;if(!t){if(e.target.closest("#gov"))return;if(e.target.closest("#gfr")&&!ended)adv();return}
const d=t.dataset;
if(t.id==="ghm"){OV=OV==="menu"?(ended?"end":""):"menu";ovPaint();return}
if(d.ov){OV=d.ov==="close"?(ended?"end":""):d.ov;ovPaint();return}
if(d.yk){const fl=d.yk==="flip";if(d.yk==="on")YK=1;else if(d.yk==="off")YK=0;else RO=-RO;saveYK();layout();if(!fl)OV=ended?"end":"";ovPaint();if(DH&&DH.refit)setTimeout(DH.refit,30);return}
if(t.id==="gse"){SEON=!SEON;try{localStorage.setItem("mzse",SEON?"1":"0")}catch(x){}t.classList.toggle("on",SEON);if(SEON)seCtx();return}
if(t.id==="gau"){AU=!AU;t.classList.toggle("on",AU);if(AU&&!typing&&!ended)at_=setTimeout(adv,600);else clearTimeout(at_);return}
if(t.id==="gsk"){if(!ended)skip();return}
if(d.so!==undefined){sPick(+d.so);return}
if(d.sg){sJudge();return}
if(d.sn){V="note";NT="clue";IT=-1;OV="menu";ovPaint();return}
if(d.r){start();return}
if(d.s!==undefined){send(d.s);return}
if(d.v){V=V===d.v?"":d.v;IT=-1;MP="";SEL="";EN=""}
else if(d.k!==undefined)IT=+d.k;else if(d.back)IT=-1;else if(d.nt)NT=d.nt;else if(d.p)MP=MP===d.p?"":d.p;else if(d.c)SEL=SEL===d.c?"":d.c;else if(d.e)EN=EN===d.e?"":d.e;
pnl()});
fonts();
[...new Set(S0.filter(s=>s&&typeof s==="object"&&!Array.isArray(s)).map(s=>bgOf(Object.assign({},ST0,s))).concat(bgOf(ST0)).filter(Boolean))].forEach(id=>{const im=new Image();im.src=SB+"bg/"+id+".webp"});
function ready(go){let dn=0;const fin=()=>{if(dn)return;dn=1;requestAnimationFrame(go)};setTimeout(fin,1800);
try{const B={"":""};let cur=D.ft||"",at=D.at;S0.forEach(x=>{if(typeof x==="string")B[cur]=(B[cur]||"")+x;else if(Array.isArray(x))B[cur]=(B[cur]||"")+x[0]+x[1];else if(x&&typeof x==="object"){if(x.ft!==undefined)cur=x.ft;else if(x.at!==undefined&&x.at!==at)cur="";if(x.at!==undefined)at=x.at}});
B[""]+=JSON.stringify([D.cho||[],D.sui||{},D.ch||"",D.at||""]);
const fam=k=>FT[k]?`'${FT[k][0]}'`:"'Shippori Mincho B1'";
Promise.all([cssP(FB)].concat(Object.keys(B).filter(k=>k&&FT[k]).map(ftLoad))).then(()=>Promise.all(Object.entries(B).filter(([k,t])=>t).map(([k,t])=>document.fonts.load(`500 16px ${fam(k)}`,t.slice(0,4000))))).then(fin,fin)}catch(x){fin()}}
try{document.fonts.addEventListener("loadingdone",()=>{if(!ended&&cs)repage()})}catch(x){}
layout();ready(()=>{layout();start()});
}
})();
