/* Εργαστήριο του Βολτ: (1) Χτίσε το κύκλωμα με αποστολές, (2) Πείραμα: προέβλεψε και σύρε. */
(function(){
const LAB={raf:0,osc:null,ac:null};
const f2=v=>String((+v).toFixed(2)).replace(".",",");
const f1=v=>String((+v).toFixed(1)).replace(".",",");
const fx=v=>{const t=+(+v).toFixed(2);return String(t).replace(".",",")};
(function css(){if(document.getElementById("labcss"))return;const s=document.createElement("style");s.id="labcss";s.textContent=`
.lbx{background:var(--panel);border:1.5px solid var(--line);border-radius:16px;padding:12px;margin:0 0 12px}
.lbm{display:flex;gap:10px;align-items:flex-start;background:linear-gradient(135deg,#0d4a45,#12544e);border:1.5px solid var(--glow);border-radius:16px;padding:12px;margin:0 0 12px}
.lbm b{display:block;font-size:12px;color:var(--glow);margin-bottom:2px}.lbm span.e{font-size:30px;line-height:1}.lbm p{margin:0;font-size:15px;line-height:1.35}
.lbc{display:block;width:100%;height:auto;border-radius:12px;background:#04201f}
.lbr{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 8px;align-items:center}.lbr>small{flex:0 0 100%;color:var(--mute);font-weight:700;font-size:12px}
.lch{border:1.5px solid var(--line);background:#0e403c;color:var(--text);font:inherit;font-weight:700;border-radius:12px;padding:9px 12px;min-width:46px;cursor:pointer}
.lch.on{background:var(--glow);border-color:var(--glow);color:#04201f}
.lrd{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.lrd div{flex:1 1 30%;background:#04201f;border-radius:10px;padding:6px 8px;text-align:center;font-size:12px;color:var(--mute)}.lrd b{display:block;font-size:17px;color:var(--text)}
.lsl{width:100%;accent-color:var(--glow);height:34px}
.lok{background:rgba(182,255,90,.15);border:1.5px solid var(--ok);border-radius:12px;padding:10px;margin:8px 0;font-weight:700}
.lbad{background:rgba(255,92,168,.12);border:1.5px solid var(--glow);border-radius:12px;padding:10px;margin:8px 0}
`;document.head.appendChild(s)})();
function stop(){cancelAnimationFrame(LAB.raf);LAB.raf=0;if(LAB.osc){try{LAB.osc.stop()}catch(e){}LAB.osc=null}}
function back(fn){return()=>{stop();fn()}}
function top(t){return `<div class="top"><button class="ex" id="lbk">‹ Πίσω</button><span class="xp">🔬</span></div><h1>${t}</h1>`}
/* ---------- Μενού ---------- */
function labOpen(){stop();try{setBg("bol")}catch(e){}
 $.innerHTML=`<div class="top"><button class="ex" id="lbk">‹ Αρχική</button><span class="xp">🔬</span></div><h1>Εργαστήριο του Βολτ</h1><p>Εδώ δεν υπάρχουν ερωτήσεις. Δοκιμάζεις μόνος σου και βλέπεις τι συμβαίνει.</p>
 <button class="chb" id="lb1" style="background:linear-gradient(135deg,#0d4a45,#1fbfa8)"><span style="font-size:30px">💡</span><div><b>Χτίσε το κύκλωμα</b><small>Αποστολές με μπαταρία, λάμπα και αντιστάτες</small></div></button>
 <button class="chb" id="lb2" style="background:linear-gradient(135deg,#7a1d4a,#ff5ca8)"><span style="font-size:30px">🧪</span><div><b>Πείραμα: προέβλεψε και σύρε</b><small>Ωμ, εκκρεμές και ήχος</small></div></button>`;
 $$("lbk").onclick=back(home);$$("lb1").onclick=()=>build(0);$$("lb2").onclick=expMenu}
/* ---------- Κύκλωμα ---------- */
const VS=[1.5,3,6,9,12],RS=[5,10,20,40];
const MIS=[
 {t:"Βάλε μόνο τον αντιστάτη R₁ = 20 Ω και τάση 6 V. Πόση ένταση περνά; (Θέλω ρεύμα 0,3 A.)",ok:s=>!s.r2&&Math.abs(s.I-.3)<.005},
 {t:"Κάνε το ρεύμα 0,6 A με έναν μόνο αντιστάτη. Βρες τον συνδυασμό τάσης και αντίστασης.",ok:s=>!s.r2&&Math.abs(s.I-.6)<.005},
 {t:"Βάλε δύο αντιστάτες σε σειρά, R₁ = 10 Ω και R₂ = 20 Ω. Ρύθμισε την τάση ώστε το ρεύμα να είναι 0,3 A.",ok:s=>s.r2&&s.mode==="s"&&s.r1===10&&s.r2===20&&Math.abs(s.I-.3)<.005},
 {t:"Δύο αντιστάτες παράλληλα. Φτιάξε ισοδύναμη αντίσταση 10 Ω.",ok:s=>s.r2&&s.mode==="p"&&Math.abs(s.Req-10)<.01},
 {t:"Η λάμπα R₁ = 10 Ω σε σειρά με τον R₂. Με τάση 12 V θέλω η λάμπα να έχει τάση 4 V. Ποιος R₂;",ok:s=>s.r2&&s.mode==="s"&&s.r1===10&&s.v===12&&Math.abs(s.V1-4)<.01},
 {t:"Παράλληλα, με τάση 6 V. Θέλω η πηγή να δίνει ολικό ρεύμα 1,5 A. Ποιοι αντιστάτες;",ok:s=>s.r2&&s.mode==="p"&&s.v===6&&Math.abs(s.I-1.5)<.01}
];
function calc(S){const v=VS[S.vi],r1=RS[S.r1i],r2=S.r2i>0?RS[S.r2i-1]:0,o={v,r1,r2,mode:S.mode};
 if(!r2){o.Req=r1;o.I=v/r1;o.V1=v;o.I1=o.I}
 else if(S.mode==="s"){o.Req=r1+r2;o.I=v/o.Req;o.V1=o.I*r1;o.V2=o.I*r2;o.I1=o.I2=o.I}
 else{o.Req=r1*r2/(r1+r2);o.I1=v/r1;o.I2=v/r2;o.I=o.I1+o.I2;o.V1=o.V2=v}
 o.P1=o.V1*o.I1;return o}
function pAt(pts,d){let L=0;const seg=[];for(let i=0;i<pts.length-1;i++){const l=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);seg.push(l);L+=l}d=((d%L)+L)%L;for(let i=0;i<seg.length;i++){if(d<=seg[i]){const k=d/seg[i];return[pts[i][0]+(pts[i+1][0]-pts[i][0])*k,pts[i][1]+(pts[i+1][1]-pts[i][1])*k]}d-=seg[i]}return pts[0]}
function pathLen(pts){let L=0;for(let i=0;i<pts.length-1;i++)L+=Math.hypot(pts[i+1][0]-pts[i][0],pts[i+1][1]-pts[i][1]);return L}
function build(mi){stop();mi=Math.max(0,Math.min(MIS.length-1,mi));
 const done=st.get("lab:done",[]);const S={vi:2,r1i:1,r2i:0,mode:"s"};let ph=0,msg="";
 const render=()=>{const c=calc(S);
  $.innerHTML=top("Χτίσε το κύκλωμα")+`<div class="lbm"><span class="e">🤖</span><div><b>Αποστολή ${mi+1} από ${MIS.length}${done.indexOf(mi)>=0?" ✓":""}</b><p>${esc(MIS[mi].t)}</p></div></div>
  <div class="lbx"><canvas class="lbc" id="lcv" width="340" height="190"></canvas>
  <div class="lrd"><div>Τάση πηγής<b>${fx(c.v)} V</b></div><div>Ολική ένταση<b>${f2(c.I)} A</b></div><div>Ισοδύναμη R<b>${fx(c.Req)} Ω</b></div></div>
  ${c.r2?`<div class="lrd"><div>R₁: τάση<b>${fx(c.V1)} V</b></div><div>R₁: ένταση<b>${f2(c.I1)} A</b></div><div>R₂: τάση<b>${fx(c.V2)} V</b></div><div>R₂: ένταση<b>${f2(c.I2)} A</b></div></div>`:""}
  <div class="lbr"><small>Τάση πηγής</small>${VS.map((v,i)=>`<button class="lch${i===S.vi?" on":""}" data-v="${i}">${fx(v)} V</button>`).join("")}</div>
  <div class="lbr"><small>Αντιστάτης R₁ (λάμπα)</small>${RS.map((v,i)=>`<button class="lch${i===S.r1i?" on":""}" data-a="${i}">${v} Ω</button>`).join("")}</div>
  <div class="lbr"><small>Αντιστάτης R₂</small><button class="lch${S.r2i===0?" on":""}" data-b="0">Κανένας</button>${RS.map((v,i)=>`<button class="lch${i+1===S.r2i?" on":""}" data-b="${i+1}">${v} Ω</button>`).join("")}</div>
  ${c.r2?`<div class="lbr"><small>Σύνδεση</small><button class="lch${S.mode==="s"?" on":""}" data-m="s">Σε σειρά</button><button class="lch${S.mode==="p"?" on":""}" data-m="p">Παράλληλα</button></div>`:""}
  ${msg}<button class="btn primary" id="lck" style="margin-top:6px">✓ Έλεγχος</button></div>
  <div style="display:flex;gap:8px">${mi>0?`<button class="btn ghost" id="lpv" style="flex:1">‹ Προηγούμενη</button>`:""}${mi<MIS.length-1?`<button class="btn ghost" id="lnx" style="flex:1">Επόμενη ›</button>`:""}</div>`;
  $$("lbk").onclick=back(labOpen);
  $.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{S.vi=+b.dataset.v;msg="";render()});
  $.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>{S.r1i=+b.dataset.a;msg="";render()});
  $.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{S.r2i=+b.dataset.b;msg="";render()});
  $.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;msg="";render()});
  if($$("lpv"))$$("lpv").onclick=()=>build(mi-1);if($$("lnx"))$$("lnx").onclick=()=>build(mi+1);
  $$("lck").onclick=()=>{const k=calc(S);if(MIS[mi].ok(k)){let x="";if(done.indexOf(mi)<0){done.push(mi);st.set("lab:done",done);try{st.set("bonus:"+P.code,bonusXP()+10);x=" +10 XP"}catch(e){}}
    msg=`<div class="lok">⚡ Μπράβο! Έγινε.${x}</div>`;if(mi<MIS.length-1)msg+=`<button class="btn primary" id="lgo">Επόμενη αποστολή ›</button>`;else msg+=`<div class="lok">Τελείωσες όλες τις αποστολές! 🏆</div>`;render();if($$("lgo"))$$("lgo").onclick=()=>build(mi+1)}
   else{msg=`<div class="lbad">Όχι ακόμα. Θυμήσου: V = I·R. Σε σειρά οι αντιστάσεις προστίθενται. Παράλληλα η ισοδύναμη είναι μικρότερη από καθεμία.</div>`;render()}};
  draw()};
 const draw=()=>{cancelAnimationFrame(LAB.raf);const cv=$$("lcv");if(!cv)return;const g=cv.getContext("2d");
  const loop=()=>{if(!document.body.contains(cv))return;const c=calc(S),W=340,H=190;g.clearRect(0,0,W,H);ph+=.016;
   const X0=40,X1=300,Y0=34,Y1=156;g.lineWidth=3;g.strokeStyle="#9bc7bf";
   const br=Math.min(1,Math.sqrt(c.P1/6));
   const bat=()=>{g.fillStyle="#04201f";g.fillRect(X0-8,86,16,36);g.fillStyle="#b6ff5a";g.fillRect(X0-8,86,16,7);g.fillStyle="#ff5ca8";g.fillRect(X0-4,98,8,24);g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="left";g.fillText(fx(c.v)+" V",X0+14,108)};
   const lamp=(x,y)=>{const rr=10+22*br;const gr=g.createRadialGradient(x,y,2,x,y,rr);gr.addColorStop(0,`rgba(182,255,90,${.3+.7*br})`);gr.addColorStop(1,"rgba(182,255,90,0)");g.fillStyle=gr;g.beginPath();g.arc(x,y,rr,0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.45+.55*br})`;g.beginPath();g.arc(x,y,9,0,7);g.fill();g.strokeStyle="#062b2a";g.lineWidth=2;g.stroke();g.lineWidth=3;g.strokeStyle="#9bc7bf"};
   const res=(x,y,t,w)=>{w=w||0;g.fillStyle="#0e403c";g.strokeStyle="#ff8fc4";g.lineWidth=2.5;g.beginPath();g.rect(x-34,y-9,68,18);g.fill();g.stroke();g.lineWidth=3;g.strokeStyle="#9bc7bf";g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="center";g.fillText(t,x,y+4)};
   let paths=[],speeds=[];
   if(!c.r2){g.beginPath();g.moveTo(X0,Y0);g.lineTo(X1,Y0);g.lineTo(X1,Y1);g.lineTo(X0,Y1);g.closePath();g.stroke();bat();lamp(170,Y0);res(X1,95,c.r1+" Ω");g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="center";g.fillText("R₁ λάμπα",170,Y0-18);
    paths=[[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1],[X0,Y0]]];speeds=[c.I]}
   else if(c.mode==="s"){g.beginPath();g.moveTo(X0,Y0);g.lineTo(X1,Y0);g.lineTo(X1,Y1);g.lineTo(X0,Y1);g.closePath();g.stroke();bat();lamp(170,Y0);g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="center";g.fillText("R₁ = "+c.r1+" Ω",170,Y0-18);res(170,Y1,"R₂ "+c.r2+" Ω");
    paths=[[[X0,Y0],[X1,Y0],[X1,Y1],[X0,Y1],[X0,Y0]]];speeds=[c.I]}
   else{const XA=140,XB=240;g.beginPath();g.moveTo(X0,Y0);g.lineTo(X1-30,Y0);g.moveTo(X0,Y1);g.lineTo(X1-30,Y1);g.moveTo(X0,Y0);g.lineTo(X0,Y1);g.moveTo(XA,Y0);g.lineTo(XA,Y1);g.moveTo(XB,Y0);g.lineTo(XB,Y1);g.stroke();bat();
    lamp(XA,95);g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="center";g.fillText("R₁ "+c.r1+" Ω",XA,Y1+(-8));res(XB,95,c.r2+" Ω");g.fillText("R₂",XB,Y0+16);
    paths=[[[X0,Y0],[XA,Y0],[XA,Y1],[X0,Y1],[X0,Y0]],[[X0,Y0],[XB,Y0],[XB,Y1],[X0,Y1],[X0,Y0]]];speeds=[c.I1,c.I2]}
   paths.forEach((p,k)=>{const L=pathLen(p),n=Math.max(6,Math.round(L/26));g.fillStyle=k?"#ff8fc4":"#ff5ca8";for(let i=0;i<n;i++){const q=pAt(p,i*L/n+ph*speeds[k]*70);g.beginPath();g.arc(q[0],q[1],3,0,7);g.fill()}});
   LAB.raf=requestAnimationFrame(loop)};loop()};
 render()}
/* ---------- Πειράματα ---------- */
function expMenu(){stop();
 $.innerHTML=top("Πείραμα: προέβλεψε και σύρε")+`<p>Πρώτα προέβλεψε τι θα γίνει. Μετά σύρε το ρυθμιστικό και δες.</p>
 <button class="chb" id="e1" style="background:linear-gradient(135deg,#0d4a45,#1fbfa8)"><span style="font-size:28px">📈</span><div><b>Νόμος του Ωμ</b><small>Τάση και ένταση</small></div></button>
 <button class="chb" id="e2" style="background:linear-gradient(135deg,#12544e,#8be3d4);color:#04201f"><span style="font-size:28px">🕰️</span><div><b>Εκκρεμές</b><small>Μήκος και περίοδος</small></div></button>
 <button class="chb" id="e4" style="background:linear-gradient(135deg,#0d4a45,#ff8fc4);color:#04201f"><span style="font-size:28px">🧲</span><div><b>Δύναμη Coulomb</b><small>Φορτία, απόσταση, έλξη και άπωση</small></div></button>
 <button class="chb" id="e3" style="background:linear-gradient(135deg,#7a1d4a,#ff5ca8)"><span style="font-size:28px">🔊</span><div><b>Ήχος</b><small>Συχνότητα, περίοδος, μήκος κύματος</small></div></button>`;
 $$("lbk").onclick=back(labOpen);$$("e1").onclick=()=>exp("ohm");$$("e2").onclick=()=>exp("pen");$$("e3").onclick=()=>exp("snd");$$("e4").onclick=()=>exp("cou")}
const EX={
 ohm:{t:"Νόμος του Ωμ",q:"Ο αντιστάτης είναι 10 Ω. Αν διπλασιάσω την τάση, η ένταση του ρεύματος:",o:["Διπλασιάζεται","Υποδιπλασιάζεται","Μένει ίδια"],a:0,
  ex:"Ανάλογο: I = V/R. Με R σταθερή, διπλή τάση δίνει διπλό ρεύμα. Η γραφική παράσταση είναι ευθεία που περνά από την αρχή.",min:0,max:12,step:.5,val:3,lab:v=>"Τάση V = "+fx(v)+" V"},
 pen:{t:"Εκκρεμές",q:"Αν μεγαλώσω το μήκος του νήματος, η περίοδος του εκκρεμούς:",o:["Μεγαλώνει","Μικραίνει","Μένει ίδια"],a:0,
  ex:"Όσο πιο μακρύ το νήμα, τόσο πιο αργά ταλαντώνεται. Προσοχή: για διπλάσια περίοδο χρειάζεται τετραπλάσιο μήκος. Η μάζα δεν παίζει ρόλο.",min:.25,max:4,step:.25,val:1,lab:v=>"Μήκος L = "+fx(v)+" m"},
 cou:{t:"Δύναμη Coulomb",q:"Αν διπλασιάσω την απόσταση ανάμεσα στα δύο φορτία, η δύναμη:",o:["Γίνεται το ένα τέταρτο","Γίνεται η μισή","Γίνεται διπλάσια"],a:0,
  ex:"Η δύναμη είναι αντιστρόφως ανάλογη του τετραγώνου της απόστασης: διπλή απόσταση δίνει 1/4 της δύναμης. Ομώνυμα φορτία απωθούνται, ετερώνυμα έλκονται.",min:1,max:4,step:.5,val:2,lab:v=>"Απόσταση r = "+fx(v)+" cm"},
 snd:{t:"Ήχος",q:"Αν αυξήσω τη συχνότητα, ο ήχος γίνεται:",o:["Πιο οξύς (ψηλός)","Πιο βαρύς (χαμηλός)","Ίδιος"],a:0,
  ex:"Μεγάλη συχνότητα σημαίνει οξύς ήχος και μικρή περίοδος. Το μήκος κύματος λ = υ/f μικραίνει. Στον αέρα υ = 340 m/s.",min:100,max:1000,step:50,val:300,lab:v=>"Συχνότητα f = "+v+" Hz"}};
function exp(k){stop();const E=EX[k];let sv=E.val,pr=-1,ph=0,sg=1;
 const render=()=>{const un=pr>=0;
  $.innerHTML=top(E.t)+`<div class="lbm"><span class="e">🤖</span><div><b>Πρόβλεψη</b><p>${esc(E.q)}</p></div></div>
  <div class="lbr">${E.o.map((t,i)=>`<button class="lch${pr===i?" on":""}" data-p="${i}" ${un?"disabled":""} style="flex:1 1 100%;text-align:left">${esc(t)}</button>`).join("")}</div>
  ${un?`<div class="${pr===E.a?"lok":"lbad"}">${pr===E.a?"⚡ Σωστά! ":"Δοκίμασε να δεις. "}${esc(E.ex)}</div>`:""}
  <div class="lbx" style="${un?"":"opacity:.45;pointer-events:none"}"><canvas class="lbc" id="lcv" width="340" height="200"></canvas>
  <div style="font-weight:800;margin:8px 0 2px" id="lbl">${E.lab(sv)}</div><input class="lsl" id="lsl" type="range" min="${E.min}" max="${E.max}" step="${E.step}" value="${sv}">
  ${k==="cou"?`<div class="lbr"><small>Φορτία</small><button class="lch${sg>0?" on":""}" data-s="1">Ομώνυμα (+ +)</button><button class="lch${sg<0?" on":""}" data-s="-1">Ετερώνυμα (+ −)</button></div>`:""}<div class="lrd" id="lrd"></div>${k==="snd"?`<button class="btn primary" id="lpl">🔊 Άκουσε τον ήχο</button>`:""}</div>`;
  $$("lbk").onclick=back(expMenu);
  $.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{pr=+b.dataset.p;render()});
  $.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{sg=+b.dataset.s;render()});
  $$("lsl").oninput=e=>{sv=+e.target.value;$$("lbl").textContent=E.lab(sv);if(LAB.osc&&k==="snd")LAB.osc.frequency.value=sv;info()};
  if($$("lpl"))$$("lpl").onclick=()=>{if(LAB.osc){stop2();$$("lpl").textContent="🔊 Άκουσε τον ήχο";return}try{const A=window.AudioContext||window.webkitAudioContext;LAB.ac=LAB.ac||new A();const o=LAB.ac.createOscillator(),gn=LAB.ac.createGain();o.type="sine";o.frequency.value=sv;gn.gain.value=.12;o.connect(gn);gn.connect(LAB.ac.destination);o.start();LAB.osc=o;$$("lpl").textContent="⏹ Σταμάτα"}catch(e){}};
  info();draw()};
 const stop2=()=>{if(LAB.osc){try{LAB.osc.stop()}catch(e){}LAB.osc=null}};
 const info=()=>{const r=$$("lrd");if(!r)return;
  if(k==="ohm")r.innerHTML=`<div>Τάση<b>${fx(sv)} V</b></div><div>Αντίσταση<b>10 Ω</b></div><div>Ένταση<b>${f2(sv/10)} A</b></div>`;
  else if(k==="pen"){const T=2*Math.PI*Math.sqrt(sv/9.8);r.innerHTML=`<div>Μήκος<b>${fx(sv)} m</b></div><div>Περίοδος<b>${f2(T)} s</b></div><div>Συχνότητα<b>${f2(1/T)} Hz</b></div>`}
  else if(k==="cou")r.innerHTML=`<div>Απόσταση<b>${fx(sv)} cm</b></div><div>Δύναμη<b>${f2(1/(sv*sv))} F₀</b></div><div>Είδος<b>${sg>0?"Άπωση":"Έλξη"}</b></div>`;
  else r.innerHTML=`<div>Συχνότητα<b>${sv} Hz</b></div><div>Περίοδος<b>${f2(1000/sv)} ms</b></div><div>Μήκος κύματος<b>${f2(340/sv)} m</b></div>`};
 const draw=()=>{const cv=$$("lcv");if(!cv)return;const g=cv.getContext("2d"),W=340,H=200;
  const loop=()=>{if(!document.body.contains(cv))return;g.clearRect(0,0,W,H);ph+=.016;
   if(k==="ohm"){const I=sv/10,ax=36,ay=170,sx=(W-60)/12,sy=(H-50)/1.2;g.strokeStyle="#9bc7bf";g.lineWidth=2;g.beginPath();g.moveTo(ax,12);g.lineTo(ax,ay);g.lineTo(W-14,ay);g.stroke();
    g.strokeStyle="#ff5ca8";g.lineWidth=3;g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+12*sx,ay-1.2*sy);g.stroke();
    g.setLineDash([4,4]);g.strokeStyle="#b6ff5a";g.lineWidth=1.5;g.beginPath();g.moveTo(ax+sv*sx,ay);g.lineTo(ax+sv*sx,ay-I*sy);g.lineTo(ax,ay-I*sy);g.stroke();g.setLineDash([]);
    g.fillStyle="#b6ff5a";g.beginPath();g.arc(ax+sv*sx,ay-I*sy,6,0,7);g.fill();g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="left";g.fillText("I (A)",ax+4,14);g.textAlign="right";g.fillText("V (V)",W-14,ay-6);
    const br=Math.min(1,I/1.2);const gr=g.createRadialGradient(290,40,2,290,40,10+24*br);gr.addColorStop(0,`rgba(182,255,90,${.2+.8*br})`);gr.addColorStop(1,"rgba(182,255,90,0)");g.fillStyle=gr;g.beginPath();g.arc(290,40,10+24*br,0,7);g.fill();g.fillStyle=`rgba(255,255,255,${.4+.6*br})`;g.beginPath();g.arc(290,40,8,0,7);g.fill()}
   else if(k==="pen"){const L=sv,T=2*Math.PI*Math.sqrt(L/9.8),th=.35*Math.cos(2*Math.PI*ph/T),len=30+L*37,px=W/2,py=14,bx=px+len*Math.sin(th),by=py+len*Math.cos(th);
    g.strokeStyle="#9bc7bf";g.lineWidth=3;g.beginPath();g.moveTo(px-30,py);g.lineTo(px+30,py);g.stroke();g.lineWidth=2;g.beginPath();g.moveTo(px,py);g.lineTo(bx,by);g.stroke();
    g.fillStyle="#ff5ca8";g.beginPath();g.arc(bx,by,12,0,7);g.fill();g.strokeStyle="#fff";g.lineWidth=2;g.stroke()}
   else if(k==="cou"){const cx=W/2,d=sv*34,x1=cx-d/2,x2=cx+d/2,y=95,F=1/(sv*sv),al=10+90*F;
    const ch=(x,t,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,20,0,7);g.fill();g.fillStyle="#04201f";g.font="800 24px system-ui";g.textAlign="center";g.fillText(t,x,y+8)};
    const ar=(x,dx)=>{g.strokeStyle="#b6ff5a";g.fillStyle="#b6ff5a";g.lineWidth=4;g.beginPath();g.moveTo(x,y+36);g.lineTo(x+dx,y+36);g.stroke();const u=dx>0?1:-1;g.beginPath();g.moveTo(x+dx,y+36);g.lineTo(x+dx-u*9,y+30);g.lineTo(x+dx-u*9,y+42);g.fill()};
    g.setLineDash([4,4]);g.strokeStyle="#9bc7bf";g.lineWidth=1.5;g.beginPath();g.moveTo(x1,y-34);g.lineTo(x2,y-34);g.stroke();g.setLineDash([]);g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="center";g.fillText("r",cx,y-40);
    ch(x1,"+","#ff5ca8");ch(x2,sg>0?"+":"−",sg>0?"#ff5ca8":"#1fbfa8");
    if(sg>0){ar(x1-24,-al);ar(x2+24,al)}else{ar(x1+24,al);ar(x2-24,-al)}
    g.font="700 11px system-ui";g.fillStyle="#e2fbf5";g.textAlign="center";g.fillText("Το μήκος του βέλους δείχνει τη δύναμη",cx,H-10)}
   else{const f=sv,cyc=f/100*2,amp=Math.min(1,.55)*60;g.strokeStyle="#ff5ca8";g.lineWidth=3;g.beginPath();for(let x=0;x<=W;x+=2){const y=H/2-amp*Math.sin((x/W)*cyc*2*Math.PI-ph*10*(f/300));x?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();
    g.fillStyle="#b6ff5a";const ix=0;g.fillStyle="#e2fbf5";g.font="700 11px system-ui";g.textAlign="left";g.fillText("Όσο πιο πυκνά τα κύματα, τόσο πιο οξύς ο ήχος",8,H-10)}
   LAB.raf=requestAnimationFrame(loop)};loop()};
 render()}
window.labOpen=labOpen;
})();
