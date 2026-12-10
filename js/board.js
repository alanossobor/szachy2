/* board.js — plansza: render, ruchy, strzałki, tryb planowania, nawigacja po ruchach */
/* ---- plansza ---- */
let shown=0;
function anim(h){$('st').classList.remove('th');const lm=h[h.length-1];
 if(lm&&h.length===shown+1&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const sz=$('b').clientWidth/8,pos=s=>{const f='abcdefgh'.indexOf(s[0]),k=+s[1]-1;return[flip?7-f:f,flip?k:7-k]},[a,b]=pos(lm.from),[c,d]=pos(lm.to),el=document.querySelector(`.sq[data-s="${lm.to}"] span`);
  if(el&&el.animate)el.animate([{transform:`translate(${(a-c)*sz}px,${(b-d)*sz}px)`},{transform:'none'}],{duration:240,easing:'cubic-bezier(.2,.8,.2,1)'})}
 shown=h.length}
let pvc=-1,liveHTML='',dr=null;const NOTES={};
function slide(lm){const sz=$('b').clientWidth/8,pos=s=>{const f='abcdefgh'.indexOf(s[0]),k=+s[1]-1;return[flip?7-f:f,flip?k:7-k]},[a,b]=pos(lm.from),[c,d]=pos(lm.to),el=document.querySelector(`.sq[data-s="${lm.to}"] span`);
 if(el&&el.animate&&!matchMedia('(prefers-reduced-motion:reduce)').matches)el.animate([{transform:`translate(${(a-c)*sz}px,${(b-d)*sz}px)`},{transform:'none'}],{duration:260,easing:'cubic-bezier(.2,.8,.2,1)'})}

const nPly=()=>g.history().length;
function vg(){if(vi===null)return g;const t=new Chess(),h=g.history();for(let i=0;i<vi;i++)t.move(h[i]);return t}
const C=s=>{const f='abcdefgh'.indexOf(s[0]),k=+s[1]-1;return[(flip?7-f:f)+.5,(flip?k:7-k)+.5]};
const DEFS=['#2f6fed','#e5484d','#DE3C4B'].map(c=>`<marker id="m${c.slice(1)}" markerWidth="4" markerHeight="4" refX="2.6" refY="2" orient="auto"><path d="M0,0L4,2L0,4z" fill="${c}"/></marker>`).join('');
function arrow(a,b,c,n,cl){const[x1,y1]=C(a),[x2,y2]=C(b),dx=Math.abs(x2-x1),dy=Math.abs(y2-y1),kn=(dx===1&&dy===2)||(dx===2&&dy===1),cx=dy===2?x1:x2,cy=dy===2?y2:y1,mx=kn?cx:(x1+x2)/2,my=kn?cy:(y1+y2)/2,pts=kn?`${x1},${y1} ${cx},${cy} ${x2},${y2}`:`${x1},${y1} ${x2},${y2}`;
 return `<polyline points="${pts}" fill="none" class="${cl||''}" pathLength="1" stroke="${c}" stroke-width=".15" stroke-opacity=".85" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#m${c.slice(1)})"/>`+(n?`<circle cx="${mx}" cy="${my}" r=".21" fill="${c}"/><text x="${mx}" y="${my+.09}" font-size=".28" text-anchor="middle" fill="#fff" font-weight="700">${n}</text>`:'')}
function drawAr(){const L=vi===null;let o='<defs>'+DEFS+'</defs>';
 if(hs>1&&L&&A&&A.list)o+=arrow(A.list[0].m.from,A.list[0].m.to,'#DE3C4B');
 if(!L&&LM)o+=arrow(LM.from,LM.to,'#DE3C4B',0,vi!==pvc?'an':'');
 plan.forEach((p,i)=>o+=arrow(p.a,p.b,i%2?'#e5484d':'#2f6fed',i+1));
 if(dr&&dr.b)o+=arrow(dr.a,dr.b,plan.length%2?'#e5484d':'#2f6fed');
 $('ar').innerHTML=o}
function render(){const X=vg(),L=vi===null,bd=X.board(),h=X.history({verbose:true}),lm=h[h.length-1];LM=lm;const tg=L&&!pm&&sel?g.moves({square:sel,verbose:true}):[];let o='';
 for(let i=0;i<64;i++){const r=i>>3,c=i&7,f=flip?7-c:c,k=flip?r:7-r,s='abcdefgh'[f]+(k+1),p=bd[7-k][f];
  let cl='sq '+((f+k)%2?'l':'d');if(L&&!pm&&s===sel)cl+=' sel';if(s===psel)cl+=' ps';if(lm&&s===lm.from)cl+=' from';if(lm&&s===lm.to)cl+=' to';
  const t=tg.find(m=>m.to===s);if(t)cl+=t.captured?' cap':' tg';
  if(hs>0&&L&&A&&A.list&&A.list[0].m.from===s)cl+=' hint';
  o+=`<div class="${cl}" data-s="${s}">${p?`<span class="${p.color==='w'?'w':'k'}"><svg class="pc"><use href="#pc-${p.type}"/></svg></span>`:''}${c===0?`<i class="co r">${k+1}</i>`:''}${r===7?`<i class="co f">${s[0]}</i>`:''}</div>`}
 $('b').innerHTML=o;$('b').classList.toggle('pv',!L);if(L)anim(h);
 const n=nPly(),cur=vi===null?n:vi,ann={},H=g.history();log.forEach(e=>ann[e.ply]=e);
 if(!L){if(pvc===-1)liveHTML=$('cb').innerHTML;if(cur!==pvc)$('cb').innerHTML=cur?(NOTES[cur-1]||'<div class="mut">Brak komentarza do tego ruchu.</div>'):'<div class="mut">Pozycja startowa.</div>'}else if(pvc!==-1)$('cb').innerHTML=liveHTML;
 if(!L&&lm&&cur!==pvc)slide(lm);
 drawAr();pvc=L?-1:cur;
 $('mc').innerHTML=H.map((s,i)=>`<span class="ch ${ann[i]?'t'+ann[i].k:''}${i+1===cur?' cur':''}" data-i="${i}">${i%2?'':`<i class="n">${i/2+1}.</i>`}${pl(s)}${ann[i]?ann[i].sym:''}</span>`).join('');
 const cc=$('mc').querySelector('.cur');if(cc)$('mc').scrollLeft=cc.offsetLeft-$('mc').clientWidth/2+cc.offsetWidth/2;
 $('mr').innerHTML=H.map((s,i)=>`<div class="mr${i+1===cur?' cur':''}" data-i="${i}"><b>${Math.floor(i/2)+1}${i%2?'…':'.'} ${pl(s)}${ann[i]?' '+ann[i].sym:''}</b><div class="nt">${NOTES[i]||''}</div></div>`).join('')||'<div class="mut">Brak ruchów.</div>';
 $('bv').textContent=pm?'Tryb strzałek: przeciągnij palcem z pola na pole. Niebieska = Ty, czerwona = rywal.':L?'':`Podgląd: ${cur===0?'pozycja startowa':'po ruchu '+cur} – ⏭ wraca do gry`;$('bv').className=(pm||!L)?'on':'';
 $('st').textContent=g.game_over()?(g.in_checkmate()?(g.turn()===me?'Checkmate – you lost':'Checkmate – you won!'):'Draw'):over?'Game over':busy?'Opponent thinking…':g.turn()===me?'Your move'+(g.in_check()?' – check!':''):'…';$('st').className=over||g.game_over()?'on':''}
$('b').onclick=e=>{const q=e.target.closest('.sq');if(!q||pm)return;const s=q.dataset.s;
 if(vi!==null||busy||over||g.game_over()||g.turn()!==me)return;
 if(sel&&sel!==s){const mv=g.moves({square:sel,verbose:true}).find(m=>m.to===s);if(mv)return play(mv)}
 const p=g.get(s);sel=p&&p.color===me?s:null;render()};
/* strzałki: przeciąganie palcem albo dwa dotknięcia */
const sqAt=e=>{const r=$('b').getBoundingClientRect(),c=Math.floor((e.clientX-r.left)/r.width*8),k=Math.floor((e.clientY-r.top)/r.height*8);if(c<0||c>7||k<0||k>7)return null;return 'abcdefgh'[flip?7-c:c]+(flip?k+1:8-k)};
const tgl=(a,b)=>{const j=plan.findIndex(p=>p.a===a&&p.b===b);if(j>=0)plan.splice(j,1);else if(plan.length<8)plan.push({a,b})};
$('b').addEventListener('pointerdown',e=>{if(!pm)return;dr={a:sqAt(e),b:null,mv:false};try{$('b').setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
$('b').addEventListener('pointermove',e=>{if(!dr)return;const s=sqAt(e);dr.b=s&&s!==dr.a?s:null;if(dr.b)dr.mv=true;drawAr()});
$('b').addEventListener('pointerup',e=>{if(!dr)return;const d=dr;dr=null;
 if(d.mv&&d.b){tgl(d.a,d.b);psel=null}else if(d.a){if(!psel)psel=d.a;else if(psel===d.a)psel=null;else{tgl(psel,d.a);psel=null}}render()});
$('b').addEventListener('pointercancel',()=>{dr=null;drawAr()});
const nav=d=>{const n=nPly(),cur=vi===null?n:vi,v=Math.max(0,Math.min(n,d===-9?0:d===9?n:cur+d));vi=v===n?null:v;sel=null;render()};
const jump=e=>{const m=e.target.closest('[data-i]');if(!m)return;const v=+m.dataset.i+1;vi=v===nPly()?null:v;sel=null;render()};
$('mc').onclick=jump;$('mr').onclick=jump;
