/* fx.js — искры, звёзды, туманности, волны, вспышки, тряска */
(function(){
 const cv=document.getElementById('bgfx'),cx=cv.getContext('2d');
 let W,H,stars=[],sparks=[],fogs=[],ripples=[];
 function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;}
 addEventListener('resize',rs);rs();
 for(let i=0;i<130;i++)stars.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.4+.3,p:Math.random()*6.28,s:Math.random()*.03+.01});
 for(let i=0;i<45;i++)sparks.push(newSpark(true));
 function newSpark(init){return{x:Math.random()*W,y:init?Math.random()*H:H+10,vy:-(Math.random()*.7+.25),vx:(Math.random()-.5)*.35,r:Math.random()*2+.6,ph:Math.random()*6.28};}
 for(let i=0;i<5;i++)fogs.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*260+180,hue:Math.random()<.55?18:325,sp:(Math.random()-.5)*.12,a:Math.random()*.05+.03});
 function tint(){cx.clearRect(0,0,W,H);
  for(const f of fogs){f.x+=f.sp;if(f.x<-f.r)f.x=W+f.r;if(f.x>W+f.r)f.x=-f.r;
   const g=cx.createRadialGradient(f.x,f.y,0,f.x,f.y,f.r);
   g.addColorStop(0,'hsla('+f.hue+',85%,55%,'+f.a+')');g.addColorStop(1,'transparent');
   cx.fillStyle=g;cx.fillRect(f.x-f.r,f.y-f.r,f.r*2,f.r*2);}
  for(const s of stars){s.p+=s.s;const a=.35+Math.sin(s.p)*.3;
   cx.fillStyle='rgba(255,235,200,'+a+')';cx.beginPath();cx.arc(s.x,s.y,s.r,0,7);cx.fill();}
  for(const p of sparks){p.ph+=.12;p.y+=p.vy;p.x+=p.vx+Math.sin(p.ph)*.3;
   if(p.y<-12){Object.assign(p,newSpark(false));}
   const fl=.55+Math.sin(p.ph*2)*.45;
   const g=cx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);
   g.addColorStop(0,'rgba(255,190,90,'+(.75*fl)+')');g.addColorStop(.4,'rgba(255,110,40,'+(.35*fl)+')');g.addColorStop(1,'transparent');
   cx.fillStyle=g;cx.beginPath();cx.arc(p.x,p.y,p.r*4,0,7);cx.fill();}
  requestAnimationFrame(tint);}
 tint();
 addEventListener('pointerdown',e=>{ripples.push({x:e.clientX,y:e.clientY,r:0,a:.8});});
 (function drawR(){cx.save();
  for(let i=ripples.length-1;i>=0;i--){const r=ripples[i];r.r+=4.5;r.a-=.02;
   if(r.a<=0){ripples.splice(i,1);continue;}
   cx.strokeStyle='rgba(255,180,80,'+r.a+')';cx.lineWidth=2;cx.beginPath();cx.arc(r.x,r.y,r.r,0,7);cx.stroke();}
  cx.restore();requestAnimationFrame(drawR);})();
 window.fx={
  burst(x,y,color,n){n=n||26;const arr=[];
   for(let i=0;i<n;i++){const a=Math.random()*6.28,v=Math.random()*4+1.5;
    arr.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,r:Math.random()*3+1,life:1,c:color});}
   (function anim(){let alive=false;cx.save();
    for(const p of arr){p.life-=.03;if(p.life>0){alive=true;p.x+=p.vx;p.y+=p.vy;p.vy+=.09;
     cx.globalAlpha=Math.max(p.life,0);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r,0,7);cx.fill();}}
    cx.restore();if(alive)requestAnimationFrame(anim);})();},
  flash(cls){const f=document.getElementById('flash');f.className=cls;
   setTimeout(function(){f.className='';},170);},
  shake(){document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');},
  confetti(){const cols=['#ffd84d','#ff9e2e','#ff5c2b','#5cff9d','#5ce1ff'];
   for(let i=0;i<70;i++){const self=this;setTimeout(function(){self.burst(Math.random()*W,Math.random()*H*.5,cols[i%cols.length],6);},i*26);}}
 };
})();
