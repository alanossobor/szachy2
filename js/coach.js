/* coach.js — move descriptions, coach comments, analysis, playing a move, opponent move */
function desc(m,bf){const t=[],early=bf.history().length<20;
 if(/[kq]/.test(m.flags))t.push('castling (safe king, rook in play)');
 else{if(m.captured)t.push(`capture: ${NAME[m.captured]} (${V[m.captured]/100} pts)`);
  if(m.promotion)t.push('promotion');
  if(early&&'nb'.includes(m.piece)&&/[18]/.test(m.from[1])&&!m.captured)t.push('piece development');
  if(early&&m.piece==='p'&&/^[de][45]$/.test(m.to))t.push('taking the centre')}
 if(m.san.includes('#'))t.push('checkmate');else if(m.san.includes('+'))t.push('check');
 return t.length?t.join(', '):'positional move'}

const NA={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const evw=s=>{const a=Math.abs(s);return a>29000?'mate':a<50?'equal position':(s>0?'You have ':'Opponent has ')+(a<150?'a slight advantage':a<400?'a clear advantage':'a decisive advantage')};
function why(m,bf,you){const t=[],o=NAME[m.piece],c=m.captured,early=bf.history().length<20,af=new Chess(bf.fen());af.move({from:m.from,to:m.to,promotion:m.promotion});
 if(/[kq]/.test(m.flags))t.push('Castling tucks the king behind the pawns and activates the rook – a safe king is the foundation.');
 else if(c){const d=V[c]-V[m.piece];t.push(`${you?'You capture':'Opponent captures'} a ${NA[c]} (${V[c]/100} pts)${d>=100?` – ${you?'you win':'they win'} material.`:d>-100?' – roughly an even trade.':`, but the ${o} is worth more – check whether it can be recaptured.`}`)}
 else if(early&&'nb'.includes(m.piece)&&/[18]/.test(m.from[1]))t.push(`Development: the ${o} comes out to ${m.to}. The sooner the pieces join the game, the easier it is to take the initiative.`);
 else if(early&&m.piece==='p'&&/^[cdef][45]$/.test(m.to))t.push('The pawn takes the centre and opens lines for the bishops and the queen.');
 else t.push(m.piece==='k'?'King move – keep an eye on its safety.':`Positional move: the ${o} goes to ${m.to}.`);
 if(m.promotion)t.push('Promotion – the pawn becomes a new, stronger piece.');
 if(m.san.includes('#'))t.push('That is checkmate – game over!');else if(m.san.includes('+'))t.push('Check forces an immediate response.');
 const f=af.fen().split(' ');f[1]=f[1]==='w'?'b':'w';f[3]='-';let sw=null;try{sw=new Chess(f.join(' '))}catch(e){}
 const th=sw&&!m.san.includes('#')?sw.moves({square:m.to,verbose:true}).filter(x=>x.captured&&x.captured!=='k'&&V[x.captured]>=Math.min(V[m.piece],320)).sort((a,b)=>V[b.captured]-V[a.captured])[0]:null;
 if(th)t.push(`${you?'This move threatens':'This piece threatens'} to capture a ${NA[th.captured]} on ${th.to}.`);
 const at=af.moves({verbose:true}).filter(x=>x.to===m.to&&x.captured).sort((a,b)=>V[a.piece]-V[b.piece])[0];
 if(at&&V[m.piece]>0){af.move(at);const df=af.moves().some(x=>x.to===m.to&&x.captured);af.undo();
  if(!df)t.push(you?`Careful: the piece on ${m.to} (${o}) is attacked and undefended – the opponent can take it for free.`:`The opponent's piece on ${m.to} is attacked and undefended – you can take it!`);
  else if(V[at.piece]<V[m.piece]-50)t.push(you?`Careful: the piece on ${m.to} (${o}) can be captured by a cheaper piece (${NAME[at.piece]}).`:`You can capture this piece with a cheaper piece (${NAME[at.piece]}) – check whether it pays off.`)}
 return t}
function coach(bf,ent,best,loss,L){const m=ent.m,bm=best.m;
 let h=`<div class="lb ${L[2]}">${L[3]} ${L[1]}</div> <span class="mut">${loss>0?`loss ≈ ${(loss/100).toFixed(1)} pawns · `:''}${fmt(ent.s)} · ${evw(ent.s)}</span><div class="mv1">Your move ${pl(m.san)}</div><ul>${why(m,bf,true).map(x=>`<li>${x}</li>`).join('')}`;
 if(loss>=50){let r=null;scoreAll(g,2,false,0,l=>r=l[0],true);
  if(r)h+=`<li>The opponent can reply ${pl(r.m.san)}${r.m.captured?` and capture a ${NA[r.m.captured]}`:''}.</li>`;
  h+=`<li><b>Better: ${pl(bm.san)}</b> – ${why(bm,bf,true)[0]}${best.s>29000?' This led to mate.':''}</li>`;
  if(loss>=120)h+='<li>You can use UNDO and try again.</li>'}
 else if(loss<=10)h+='<li>The engine would pick the same move.</li>';
 $('cb').innerHTML=h+'</ul>'}
function analyze(){const t=++TOK;A={fen:g.fen(),list:null};scoreAll(g,2,true,t,l=>{A.list=l})}
function play(mv){
 if(!A||A.fen!==g.fen())A={fen:g.fen(),list:null};
 if(!A.list)scoreAll(g,2,true,++TOK,l=>A.list=l,true);
 const ent=A.list.find(e=>e.m.from===mv.from&&e.m.to===mv.to&&e.m.promotion===mv.promotion),best=A.list[0];
 let loss=Math.max(0,best.s-ent.s);if(ent.s>700&&best.s>700)loss=Math.min(loss,40);
 const bf=new Chess(g.fen()),ply=g.history().length;prevLen=ply;
 g.move({from:mv.from,to:mv.to,promotion:mv.promotion});sel=null;hs=0;plan=[];
 const L=LB.find(x=>loss<=x[0]);log.push({ply,k:L[2],sym:L[3],loss,san:mv.san,n:Math.floor(ply/2)+1});
 coach(bf,ent,best,loss,L);NOTES[ply]=$('cb').innerHTML;render();
 if(g.game_over())return finish();ai()}
function ai(){busy=true;$('st').textContent='Opponent thinking…';$('st').classList.add('th');const t=++TOK,L=LV[$('lv').value],t0=Date.now(),W=700+Math.random()*900;
 setTimeout(()=>scoreAll(g,L.d,L.n>0,t,l=>setTimeout(()=>{if(t!==TOK)return;const c=l.filter(e=>e.s>=l[0].s-L.n),e=Math.random()<(L.r||0)?l[Math.random()*l.length|0]:c[Math.random()*c.length|0];
  const bf=new Chess(g.fen()),pq=g.history().length;g.move({from:e.m.from,to:e.m.to,promotion:e.m.promotion});NOTES[pq]=`<div class="mut">Opponent's move</div><ul><li>${pl(e.m.san)}: ${why(e.m,bf,false).join(' ')}</li></ul>`;busy=false;render();if(g.game_over())return finish();analyze()},Math.max(0,t0+W-Date.now())),false),30)}
