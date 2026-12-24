/* Sarvopaya film toolkit — deterministic helpers shared by every scene. */
(function(){
const F=window.__FILM||{W:1920,H:1080};
const W=F.W,H=F.H,port=W/H<1.2,u=port?W/1300:W/1920;
const PAL={black:'#08090D',red:'#ED2830',blue:'#00D9FF',purple:'#8B5CF6',emerald:'#00E5A8',orange:'#FF8A30',gold:'#F2C94C',white:'#FFFFFF'};
const COL=[PAL.blue,PAL.purple,PAL.emerald,PAL.orange,PAL.gold];
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const FX={W,H,u,port,PAL,COL,cl,
 eo:x=>1-Math.pow(1-cl(x),3), eo4:x=>1-Math.pow(1-cl(x),4),
 eio:x=>{x=cl(x);return x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2},
 sg:(t,a,b)=>cl((t-a)/(b-a)), lerp:(a,b,k)=>a+(b-a)*k,
 rng(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}},
 canvas(host){const cv=document.createElement('canvas');cv.width=W;cv.height=H;cv.setAttribute('data-layout-allow-overflow','');cv.style.cssText='position:absolute;left:0;top:0;width:'+W+'px;height:'+H+'px';host.insertBefore(cv,host.firstChild);return cv},
 rgba(hex,a){const n=parseInt(hex.slice(1),16);return 'rgba('+(n>>16)+','+((n>>8)&255)+','+(n&255)+','+a+')'},
 bg(g){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle=PAL.black;g.fillRect(0,0,W,H);
  const vg=g.createRadialGradient(W/2,H/2,0,W/2,H/2,Math.max(W,H)*.65);vg.addColorStop(0,'rgba(34,24,56,.5)');vg.addColorStop(1,'rgba(8,9,13,0)');g.fillStyle=vg;g.fillRect(0,0,W,H)},
 _bl:null,
 bloom(g,cv,k=.9){if(!FX._bl){FX._bl=document.createElement('canvas');FX._bl.width=Math.round(W/4);FX._bl.height=Math.round(H/4);FX._blg=FX._bl.getContext('2d')}
  const b=FX._blg;b.globalCompositeOperation='copy';b.filter='blur(6px)';b.drawImage(cv,0,0,FX._bl.width,FX._bl.height);b.filter='none';
  g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='lighter';g.globalAlpha=k;g.drawImage(FX._bl,0,0,W,H);g.globalAlpha=k*.5;g.drawImage(FX._bl,-W*.02,-H*.02,W*1.04,H*1.04);g.globalAlpha=1;g.globalCompositeOperation='source-over'},
 // light-wipe edges: scene ends with a flash of its accent colour, the next scene decays from it
 edge(g,t,dur,inCol,outCol,inD=.45,outD=.3){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';
  if(inCol&&t<inD){g.globalAlpha=Math.pow(1-t/inD,2);g.fillStyle=inCol;g.fillRect(0,0,W,H)}
  const o=t-(dur-outD);if(outCol&&o>0){g.globalAlpha=Math.pow(o/outD,2);g.fillStyle=outCol;g.fillRect(0,0,W,H)}g.globalAlpha=1},
 cam:null,
 P(c,x,y,z){let dx=x-c.x,dy=y-c.y,dz=z-c.z;const cy=Math.cos(c.yaw||0),sy=Math.sin(c.yaw||0);const x1=dx*cy-dz*sy,z1=dx*sy+dz*cy;
  const cp=Math.cos(c.pit||0),sp=Math.sin(c.pit||0);const y1=dy*cp-z1*sp,z2=dy*sp+z1*cp;if(z2<30)return null;const s=1100*u/z2;return{x:W/2+x1*s,y:H/2+y1*s,s,z:z2}},
 glow(g,x,y,r,col,a){const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,FX.rgba(col,a));gr.addColorStop(1,FX.rgba(col,0));g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,6.2832);g.fill()},
 // abstract glass panel in 3D. p={x,y,z,w,h,ry,rx}; draw(g,t) paints content in panel-local space (0..2w,0..2h)
 panel(g,c,p,col,alpha,content,t){const cr=Math.cos(p.ry||0),sr=Math.sin(p.ry||0),cx=Math.cos(p.rx||0),sx=Math.sin(p.rx||0);
  const L=[[-p.w,-p.h],[p.w,-p.h],[p.w,p.h],[-p.w,p.h]].map(([lx,ly])=>{const y1=ly*cx,z1=ly*sx;return FX.P(c,p.x+lx*cr+z1*sr*0,p.y+y1,p.z+lx*sr+z1*cr*0)});
  if(L.some(q=>!q))return null;const [A,B,C,D]=L;
  g.globalCompositeOperation='lighter';
  const gr=g.createLinearGradient(A.x,A.y,C.x,C.y);gr.addColorStop(0,FX.rgba(col,.22*alpha));gr.addColorStop(.5,FX.rgba(col,.05*alpha));gr.addColorStop(1,FX.rgba(col,.14*alpha));
  g.fillStyle=gr;g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.lineTo(C.x,C.y);g.lineTo(D.x,D.y);g.closePath();g.fill();
  g.strokeStyle=FX.rgba(col,.75*alpha);g.lineWidth=Math.max(1,2.2*A.s);g.stroke();
  const hl=g.createLinearGradient(A.x,A.y,B.x,B.y);hl.addColorStop(0,'rgba(255,255,255,0)');hl.addColorStop(.5,'rgba(255,255,255,'+(.7*alpha)+')');hl.addColorStop(1,'rgba(255,255,255,0)');g.strokeStyle=hl;g.lineWidth=Math.max(1,1.6*A.s);g.beginPath();g.moveTo(A.x,A.y);g.lineTo(B.x,B.y);g.stroke();
  if(content&&A.s>.12){g.save();const ux=(B.x-A.x)/(2*p.w),uy=(B.y-A.y)/(2*p.w),vx=(D.x-A.x)/(2*p.h),vy=(D.y-A.y)/(2*p.h);g.setTransform(ux,uy,vx,vy,A.x,A.y);g.globalAlpha=alpha;content(g,p.w*2,p.h*2,t,col);g.restore()}
  g.globalAlpha=1;return{A,B,C,D,cx:(A.x+C.x)/2,cy:(A.y+C.y)/2,s:A.s}},
 // abstract panel contents (no fake figures)
 content:{
  bars(g,w,h,t,col){g.fillStyle=FX.rgba(col,.8);for(let i=0;i<7;i++){const k=.25+.7*Math.abs(Math.sin(t*.9+i*1.7));g.fillRect(w*.1+i*w*.12,h*.85-h*.7*k,w*.07,h*.7*k)}},
  line(g,w,h,t,col){g.strokeStyle=FX.rgba(col,.95);g.lineWidth=5;g.beginPath();for(let i=0;i<=24;i++){const x=w*.08+i*w*.84/24,y=h*.55-Math.sin(i*.5+t*1.4)*h*.22-i*h*.008;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()},
  ring(g,w,h,t,col){const r=Math.min(w,h)*.32;g.strokeStyle=FX.rgba(col,.3);g.lineWidth=9;g.beginPath();g.arc(w/2,h/2,r,0,6.2832);g.stroke();g.strokeStyle=FX.rgba(col,.95);g.beginPath();g.arc(w/2,h/2,r,-1.57,-1.57+6.2832*(.35+.4*Math.abs(Math.sin(t*.6))));g.stroke()},
  dots(g,w,h,t,col){for(let i=0;i<24;i++){const x=w*(.12+.76*((i*37)%24)/24),y=h*(.15+.7*((i*11)%24)/24);g.fillStyle=FX.rgba(col,.35+.6*Math.abs(Math.sin(t*1.3+i)));g.beginPath();g.arc(x,y,Math.min(w,h)*.035,0,6.2832);g.fill()}},
  grid(g,w,h,t,col){g.strokeStyle=FX.rgba(col,.45);g.lineWidth=2;for(let i=1;i<5;i++){g.beginPath();g.moveTo(w*i/5,h*.1);g.lineTo(w*i/5,h*.9);g.stroke();g.beginPath();g.moveTo(w*.1,h*i/5);g.lineTo(w*.9,h*i/5);g.stroke()}}
 },
 // letter-by-letter headline; returns selector for GSAP
 text(host,lines,o={}){const el=document.createElement('div');const size=(o.size||56)*u;
  el.style.cssText='position:absolute;left:0;width:'+W+'px;top:'+(o.top!=null?o.top:H*.78)+'px;text-align:center;font:700 '+size+'px "Space Grotesk",sans-serif;letter-spacing:.26em;padding-left:.26em;color:'+(o.color||'#fff')+';text-transform:uppercase;line-height:1.28;white-space:nowrap;text-shadow:0 0 28px rgba(8,9,13,.9)';
  el.id=o.id;el.innerHTML=lines.map((ln,li)=>'<div>'+ln.split('').map(c=>'<span class="l" style="display:inline-block;white-space:pre'+(o.hi&&o.hi[li]?';color:'+o.hi[li]:'')+'">'+c+'</span>').join('')+'</div>').join('');host.appendChild(el);return el},
 // standard in/out for headline letters
 textAnim(tl,id,at,hold,stag=.035){tl.fromTo('#'+id+' .l',{opacity:0,y:22*u,filter:'blur(12px)'},{opacity:1,y:0,filter:'blur(0px)',duration:.8,ease:'power3.out',stagger:stag},at);
  tl.to('#'+id,{opacity:0,filter:'blur(10px)',duration:.5,ease:'power2.in'},at+hold)},
 shade(g,from=.5,a=.78){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.globalAlpha=1;const gr=g.createLinearGradient(0,H*from,0,H);gr.addColorStop(0,'rgba(8,9,13,0)');gr.addColorStop(1,'rgba(8,9,13,'+a+')');g.fillStyle=gr;g.fillRect(0,H*from,W,H*(1-from))},
 drive(tl,dur,fn){const s={t:0};fn(0);tl.fromTo(s,{t:0},{t:dur,duration:dur,ease:'none',onUpdate(){fn(s.t)}},0)}
};
window.FX=FX;
})();
