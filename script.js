/* script.js — ЛолоКвиз: логика (v3) */
(function(){
"use strict";
const D=window.LOLO_DATA;
const $=s=>document.querySelector(s);
const HASH=2741339881;
function h(s){let x=5381;const t="lolo2026"+s+"lolo2026";for(let i=0;i<t.length;i++){x=((x*33)^t.charCodeAt(i))>>>0;}return x;}
/* ---------- защита: F12, копирование, DevTools ---------- */
const COVER='<div style="position:fixed;inset:0;background:#071429;z-index:2147483647;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:14px;font-family:Arial,sans-serif;color:#ffd7b0"><div style="font-size:52px">⚡</div><div style="font-size:24px;font-weight:bold;letter-spacing:2px">ДОСТУП К КОДУ ЗАКРЫТ</div><div style="font-size:14px;opacity:.7">ЛолоКвиз охраняет свои тайны</div></div>';
let covered=false;
function cover(){
 if(covered)return;covered=true;
 const d=document.createElement("div");d.id="loloCover";d.innerHTML=COVER;
 document.body.innerHTML="";document.body.appendChild(d);
 setTimeout(()=>{try{window.close();}catch(e){}},400);
}
(function guard(){
 const free=t=>t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||(t.closest&&t.closest(".copyok")));
 ["contextmenu","selectstart","dragstart"].forEach(ev=>document.addEventListener(ev,function(e){
  if(free(e.target))return;e.preventDefault();},true));
 ["copy","cut"].forEach(ev=>document.addEventListener(ev,function(e){
  if(free(e.target))return;e.preventDefault();},true));
 document.addEventListener("keydown",function(e){
  const k=(e.key||"").toUpperCase();
  if(e.key==="F12"){e.preventDefault();cover();return;}
  if(e.ctrlKey&&e.shiftKey&&(k==="I"||k==="J"||k==="C")){e.preventDefault();cover();return;}
  if(e.ctrlKey&&(k==="U"||k==="S"||k==="P")){e.preventDefault();return;}
  if(e.ctrlKey&&(k==="C"||k==="X"||k==="A")&&!free(e.target))e.preventDefault();
 },true);
 setInterval(function(){
  if(covered)return;
  if(window.outerWidth-window.innerWidth>170||window.outerHeight-window.innerHeight>170)cover();
 },1200);
})();
/* ---------- звук ---------- */
let AC=null;
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}return AC;}
const Snd={
 tone(f,t,dur,type,vol){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type||"sine";o.frequency.value=f;
  g.gain.setValueAtTime(vol||.08,a.currentTime);g.gain.exponentialRampToValueAtTime(.001,a.currentTime+dur);
  o.connect(g);g.connect(a.destination);o.start();o.frequency.exponentialRampToValueAtTime(t||f,a.currentTime+dur);o.stop(a.currentTime+dur);},
 ok(){this.tone(520,780,.16,"triangle",.09);setTimeout(()=>this.tone(780,1040,.2,"triangle",.08),110);},
 bad(){this.tone(190,80,.34,"sawtooth",.09);},
 tap(){this.tone(700,900,.07,"sine",.03);},
 win(){[523,659,784,1046].forEach((f,i)=>setTimeout(()=>this.tone(f,f*1.1,.24,"triangle",.09),i*130));},
 fire(){this.tone(900,1400,.12,"square",.04);}
};
/* ---------- утилиты ---------- */
let friendMode=false;
function show(id){document.querySelectorAll(".stage").forEach(s=>s.classList.remove("on"));const el=$("#"+id);el.classList.add("on");window.scrollTo(0,0);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function toast(msg){const t=document.createElement("div");t.className="toast";t.textContent=msg;document.body.appendChild(t);setTimeout(()=>t.remove(),1800);}
function copyText(txt,cb){
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(()=>{cb&&cb();}).catch(()=>fallback());}
 else fallback();
 function fallback(){const ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";ta.className="copyok";document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");cb&&cb();}catch(e){toast("Не удалось скопировать");}ta.remove();}}
/* ---------- переходы ---------- */
function goto(s){
 if(s==="gate")show("st-gate");
 else if(s==="math")startMath();
 else if(s==="menu")show("st-menu");
 else if(s==="creator")show("st-creator");
 else if(s==="friend")show("st-friend");}
/* ---------- врата ---------- */
$("#gateBtn").addEventListener("click",tryGate);
$("#gateInp").addEventListener("keydown",e=>{if(e.key==="Enter")tryGate();});
function tryGate(){
 if(h($("#gateInp").value.trim())===HASH){Snd.ok();fx.flash("gold");fx.burst(innerWidth/2,innerHeight/2,"#ff9e2e",40);setTimeout(()=>goto("math"),450);}
 else{Snd.bad();fx.flash("red");fx.shake();$("#gateErr").textContent="Печать не пала. Пароль неверный.";}}
/* ---------- барьер математики: 7 вариаций по 2 примера ---------- */
const MATHV=[
 [["√625 × 48 ÷ 16 + 27³ ÷ 81",318],["(19² − 61) × 4 − 2¹⁰ ÷ 8",1072]],
 [["14² − 7³ ÷ 49 + 5⁴ ÷ 25",214],["√1296 × 31 + (48 ÷ 6)³ ÷ 16 − 5²",1123]],
 [["√3969 × 5 − 6⁴ ÷ 54 + 128 ÷ 4",323],["2⁹ + 3⁵ ÷ 9 − 17 × 21",182]],
 [["17³ ÷ 17 + 5⁴ − 96 ÷ 8",902],["(33² − 89) ÷ 25 + √9604",138]],
 [["4⁴ + 12 × 31 − √3364",570],["11² × 9 − 8³ + 750 ÷ 25",607]],
 [["√1369 × 27 − 6⁴ ÷ 81 + 4³",1047],["15² + 3⁴ − (2⁷ + 89) ÷ 7",275]],
 [["23² ÷ 23 + 14 × 37 − √6400",461],["9⁴ ÷ 27 + 128 ÷ 32 − 5³",122]]];
let mv=0,mi=0;
function startMath(){
 mv=Math.floor(Math.random()*MATHV.length);mi=0;show("st-math");showMath();
}
function showMath(){
 $("#mathQ").textContent=(mi+1)+"/2:  "+MATHV[mv][mi][0]+" = ?";
 $("#mathInp").value="";$("#mathErr").textContent="";$("#mathInp").focus();
}
$("#mathBtn").addEventListener("click",tryMath);
$("#mathInp").addEventListener("keydown",e=>{if(e.key==="Enter")tryMath();});
function tryMath(){
 const v=$("#mathInp").value.trim();
 if(v!==""&&+v===MATHV[mv][mi][1]){Snd.ok();fx.flash("gold");const r=$("#mathInp").getBoundingClientRect();fx.burst(r.left+r.width/2,r.top+r.height/2,"#ff9e2e",24);
  mi++;if(mi<2)setTimeout(showMath,350);else{setTimeout(()=>goto("menu"),600);}}
 else{Snd.bad();fx.flash("red");fx.shake();$("#mathErr").textContent="Неверно. Порядок: степени и корни, потом × и ÷, потом + и −.";}}
/* ---------- меню ---------- */
function bestOf(id){return +(localStorage.getItem("lolo_best_"+id)||0);}
function buildMenu(){
 const grid=$("#seasons");grid.innerHTML="";
 D.order.forEach((id,idx)=>{
  const m=D.meta[id],best=bestOf(id);
  const card=document.createElement("div");card.className="scard";card.style.animationDelay=(idx*.06)+"s";
  card.innerHTML='<div class="inner" style="--c:'+m.color+'"><div class="em">'+m.emoji+'</div><div class="nm">'+m.name+'</div><div class="rec">Рекорд: '+(best||"—")+'/40</div></div>';
  const inner=card.querySelector(".inner");
  inner.addEventListener("mousemove",e=>{const r=inner.getBoundingClientRect();
   const rx=((e.clientY-r.top)/r.height-.5)*-14,ry=((e.clientX-r.left)/r.width-.5)*14;
   inner.style.transform="rotateX("+rx+"deg) rotateY("+ry+"deg) translateZ(10px)";});
  inner.addEventListener("mouseleave",()=>inner.style.transform="");
  inner.addEventListener("click",e=>{Snd.tap();startQuiz(id);});
  grid.appendChild(card);});
}
$("#creatorBtn").addEventListener("click",()=>{Snd.tap();goto("creator");});
$("#friendBtn").addEventListener("click",()=>{Snd.tap();goto("friend");});
/* ---------- квиз сезонов ---------- */
let Q={list:[],i:0,cat:null,score:0,streak:0,timer:null,tleft:25};
function startQuiz(cat){
 Q.cat=cat;Q.list=shuffle(D.cats[cat]);Q.i=0;Q.score=0;Q.streak=0;
 show("st-quiz");nextQ();
}
function nextQ(){
 clearInterval(Q.timer);
 if(Q.i>=Q.list.length){endQuiz();return;}
 const q=Q.list[Q.i];
 $("#qNum").textContent="Вопрос "+(Q.i+1)+"/40";
 $("#qStreak").textContent=Q.streak>=2?"🔥 серия ×"+Q.streak:"";
 $("#qText").textContent=q.q;
 const box=$("#qOpts");box.innerHTML="";
 q.o.forEach((opt,idx)=>{
  const b=document.createElement("button");b.className="opt";b.textContent=opt;
  b.addEventListener("click",()=>answer(idx,b,q));
  box.appendChild(b);});
 Q.tleft=25;updBar();
 Q.timer=setInterval(()=>{Q.tleft--;updBar();
  if(Q.tleft<=0){clearInterval(Q.timer);revealWrong(q,null);}},1000);
 $("#qText").style.animation="none";void $("#qText").offsetWidth;$("#qText").style.animation="";
 box.querySelectorAll(".opt").forEach((b,i)=>{b.style.animation="rise .4s ease both";b.style.animationDelay=(i*.07)+"s";});
}
function updBar(){$("#tbar").style.width=(Q.tleft/25*100)+"%";}
function revealWrong(q,btn){
 clearInterval(Q.timer);
 document.querySelectorAll("#qOpts .opt").forEach((b,i)=>{if(i===q.c)b.classList.add("correct");b.disabled=true;});
 if(btn)btn.classList.add("wrong");
 Snd.bad();fx.flash("red");fx.shake();
 $("#qStreak").textContent="";
 Q.streak=0;
 setTimeout(nextQ,1100);
}
function answer(idx,btn,q){
 clearInterval(Q.timer);
 if(idx===q.c){
  btn.classList.add("correct");btn.disabled=true;
  Q.streak++;let pts=10+(Q.streak>=3?5:0);
  Q.score+=pts;Snd.ok();
  if(Q.streak===3)Snd.fire();
  const r=btn.getBoundingClientRect();fx.burst(r.left+r.width/2,r.top+r.height/2,"#7cff6b",22);
  $("#qScore").textContent="Очки: "+Q.score;
 }else{revealWrong(q,btn);return;}
 setTimeout(nextQ,650);
}
function endQuiz(){
 clearInterval(Q.timer);
 const cat=Q.cat,m=D.meta[cat],best=bestOf(cat),isNew=Q.score>best;
 if(isNew){localStorage.setItem("lolo_best_"+cat,Q.score);Snd.win();fx.confetti();}
 $("#resTitle").textContent=m.emoji+" "+m.name;
 $("#resScore").textContent=Q.score+" очков";
 $("#resBest").textContent=isNew?"Новый рекорд! Прошлый: "+best:"Рекорд: "+best+"/400";
 show("st-result");
}
$("#againBtn").addEventListener("click",()=>startQuiz(Q.cat));
$("#menuBtn").addEventListener("click",()=>goto("menu"));
/* ---------- конструктор своего теста ---------- */
let crow=0;
function addCRow(){
 crow++;
 const d=document.createElement("div");d.className="qrow";
 d.innerHTML='<div class="mini">Вопрос '+crow+'</div>'+
  '<input class="inp cq" placeholder="Вопрос">'+
  '<div class="row"><input class="inp co" style="flex:1;min-width:130px" placeholder="Вариант 1"><input class="inp co" style="flex:1;min-width:130px" placeholder="Вариант 2"></div>'+
  '<div class="row"><input class="inp co" style="flex:1;min-width:130px" placeholder="Вариант 3"><input class="inp co" style="flex:1;min-width:130px" placeholder="Вариант 4"></div>'+
  '<div class="mini">Правильный: <select class="inp" style="width:auto;display:inline-block;padding:6px 10px"><option>1</option><option>2</option><option>3</option><option>4</option></select></div>';
 $("#cRows").appendChild(d);
}
$("#addQBtn").addEventListener("click",()=>{addCRow();Snd.tap();});
function buildTest(){
 const name=$("#cName").value.trim()||"Тест друга";
 const qs=[];
 document.querySelectorAll("#cRows .qrow").forEach(row=>{
  const q=row.querySelector(".cq").value.trim();
  const os=[...row.querySelectorAll(".co")].map(i=>i.value.trim());
  const c=+row.querySelector("select").value-1;
  if(q&&os.every(o=>o))qs.push({q:q,o:os,c:c});});
 if(qs.length<1){toast("Заполните хотя бы один вопрос целиком");return null;}
 return {t:name,q:qs};
}
function encodeTest(t){
 let s=JSON.stringify(t);
 let b=btoa(unescape(encodeURIComponent(s)));
 return "LOLO"+b.replace(/=+$/,"").replace(/(.{76})/g,"$1-");
}
function decodeTest(code){
 try{
  code=code.trim().replace(/^LOLO/,"").replace(/-/g,"");
  const pad=code.length%4===2?"==":code.length%4===3?"=":"";
  const s=decodeURIComponent(escape(atob(code+pad)));
  const t=JSON.parse(s);
  if(t&&Array.isArray(t.q)&&t.q.length)return t;
 }catch(e){}
 return null;
}
$("#genBtn").addEventListener("click",()=>{
 const t=buildTest();if(!t)return;
 const code=encodeTest(t);
 const link=location.href.split("#")[0].split("?")[0]+"?code="+code;
 $("#cCode").textContent=code;
 $("#cLink").value=link;
 $("#cOut").style.display="block";
 Snd.ok();
});
$("#copyCodeBtn").addEventListener("click",()=>{
 copyText($("#cCode").textContent,()=>toast("Код скопирован! ✅"));});
$("#copyLinkBtn").addEventListener("click",()=>{
 copyText($("#cLink").value,()=>toast("Ссылка скопирована! Друг вставит её в браузер — и тест откроется ✅"));});
$("#cMenuBtn").addEventListener("click",()=>goto("menu"));
/* ---------- тест друга ---------- */
$("#friendGo").addEventListener("click",()=>{
 const t=decodeTest($("#fInp").value);
 if(!t){Snd.bad();fx.flash("red");$("#fErr").textContent="Код не распознан. Проверь, что скопирован целиком.";return;}
 startFriend(t);
});
$("#fMenuBtn").addEventListener("click",()=>goto("menu"));
let F=null;
function startFriend(t){
 F=t;F.list=shuffle(t.q);F.i=0;F.score=0;F.streak=0;
 show("st-fq");nextF();
}
function nextF(){
 if(F.i>=F.list.length){
  $("#fTitle").textContent="Тест «"+F.t+"»";
  $("#fScore").textContent="Итог: "+F.score+" очков";
  if(friendMode)$("#fMenuBtn2").style.display="none";
  show("st-fres");Snd.win();fx.confetti();return;}
 const q=F.list[F.i];
 $("#fNum").textContent="Вопрос "+(F.i+1)+"/"+F.list.length;
 $("#fText").textContent=q.q;
 $("#fStreak").textContent=F.streak>=2?"🔥 серия ×"+F.streak:"";
 const box=$("#fOpts");box.innerHTML="";
 q.o.forEach((opt,idx)=>{
  const b=document.createElement("button");b.className="opt";b.textContent=opt;
  b.addEventListener("click",()=>answerF(idx,b,q));
  box.appendChild(b);});
}
function answerF(idx,btn,q){
 if(idx===q.c){
  btn.classList.add("correct");btn.disabled=true;F.streak++;F.score+=10+(F.streak>=3?5:0);
  Snd.ok();const r=btn.getBoundingClientRect();fx.burst(r.left+r.width/2,r.top+r.height/2,"#7cff6b",22);
  $("#fScore").textContent="Очки: "+F.score;
  setTimeout(nextF,650);
 }else{
  btn.classList.add("wrong");
  document.querySelectorAll("#fOpts .opt").forEach((b,i)=>{if(i===q.c)b.classList.add("correct");b.disabled=true;});
  Snd.bad();fx.flash("red");fx.shake();F.streak=0;
  setTimeout(nextF,1100);}
}
$("#fAgainBtn").addEventListener("click",()=>startFriend(F));
$("#fMenuBtn2").addEventListener("click",()=>goto("menu"));
/* ---------- автозапуск по ссылке ?code= ---------- */
(function(){
 addCRow();addCRow();addCRow();
 let code=null;
 const p=new URLSearchParams(location.search);
 code=p.get("code")||p.get("c");
 if(!code&&location.hash.length>8&&location.hash.indexOf("code=")===1)code=decodeURIComponent(location.hash.slice(6));
 if(code){
  const t=decodeTest(code);
  if(t){friendMode=true;buildMenu();startFriend(t);return;}
  show("st-friend");$("#fErr").textContent="Код из ссылки не распознан.";$("#fInp").value=code;return;}
 goto("gate");
})();
})();
