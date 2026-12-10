/* home.js — HOME screen: username, bot carousel with per-bot stats, past games, review of saved games.
   Bots are just data: edit BOTS (lv = engine level 1-7 from the settings list). */
const BOTS=[
 {id:"rookie",name:"Rookie",lv:1,elo:400,diff:"Beginner",desc:"Just learned how the pieces move. Grabs anything in reach."},
 {id:"casual",name:"Casual",lv:2,elo:600,diff:"Easy",desc:"Plays for fun and often forgets about defence."},
 {id:"clubby",name:"Clubby",lv:3,elo:800,diff:"Easy",desc:"Solid basics, but blunders under pressure."},
 {id:"tactician",name:"Tactician",lv:4,elo:1000,diff:"Medium",desc:"Hunts for quick tactics and simple forks."},
 {id:"steady",name:"Steady",lv:5,elo:1200,diff:"Hard",desc:"Patient and careful – rarely gives away material."},
 {id:"sharp",name:"Sharp",lv:6,elo:1400,diff:"Hard",desc:"Aggressive, calculates deeper than most club players."},
 {id:"engine",name:"Engine",lv:7,elo:1500,diff:"Expert",desc:"Plays the strongest moves it can find."}];
const LU={"trophy": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"/><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"/><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"/><path d=\"M4 22h16\"/><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"/><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"/>", "handshake": "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"/><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"/><path d=\"m21 3 1 11h-2\"/><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"/><path d=\"M3 4h8\"/>", "circle-x": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m15 9-6 6\"/><path d=\"m9 9 6 6\"/>", "search": "<path d=\"m21 21-4.34-4.34\"/><circle cx=\"11\" cy=\"11\" r=\"8\"/>"};
const lu=n=>`<svg class="ic" viewBox="0 0 24 24">${LU[n]}</svg>`,botIc=`<svg class="ic" viewBox="0 0 24 24"><path d="${IC.bot}"/></svg>`,RES={w:'🏆',t:'🤝',l:'❌'};
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let USER=ld('chess.user',''),ST=ld('chess.stats',{}),GAMES=ld('chess.games',[]),curBot=null;
function arrows(){const t=$('bt'),i=Math.round(t.scrollLeft/(t.clientWidth+12));$('bl').classList.toggle('off',i<=0);$('br').classList.toggle('off',i>=BOTS.length-1)}
function renderHome(){
 const w=$('wel');w.textContent='WELCOME, ';const u=document.createElement('b');u.textContent=USER;w.append(u);
 const t=$('bt'),x=t.scrollLeft;
 t.innerHTML=BOTS.map(b=>{const s=ST[b.id]||{w:0,t:0,l:0};return `<div class="bc"><div class="bh"><div class="bav">${botIc}</div><div><div class="bn">${b.name}</div><div class="bd">${b.desc}</div></div></div><div class="bm"><span>ELO: <b>${b.elo}</b></span><span>DIFF: <b>${b.diff.toUpperCase()}</b></span></div><div class="bs"><div class="sb w">${lu('trophy')}<b>${s.w}</b></div><div class="sb t">${lu('handshake')}<b>${s.t}</b></div><div class="sb l">${lu('circle-x')}<b>${s.l}</b></div></div><button class="play" data-b="${b.id}">PLAY</button></div>`}).join('');
 t.scrollLeft=x;arrows();
 $('pgl').innerHTML=GAMES.length?GAMES.map(r=>{const b=BOTS.find(y=>y.id===r.bot)||BOTS[0];return `<div class="gr"><div class="gav">${botIc}</div><div class="gn">${b.name} <span class="mut">(${b.elo})</span></div><div class="gres">${RES[r.res]}</div><button class="gl" data-g="${r.id}" aria-label="Review game">${lu('search')}</button></div>`}).join(''):'<div class="mut" style="padding:8px 0">No games yet – pick a bot and press PLAY.</div>'}
function playBot(b){if(!g||over||g.game_over()||!curBot||curBot.id!==b.id){$('lv').value=String(b.lv);ue();curBot=b;document.body.classList.remove('rv');newGame();$('on').textContent=b.name+' ('+b.elo+')'}show('game')}
function recordGame(res){if(!g||!curBot||!g.history().length)return;const k=res==='win'?'w':res==='draw'?'t':'l';(ST[curBot.id]=ST[curBot.id]||{w:0,t:0,l:0})[k]++;
 GAMES.unshift({id:Date.now(),bot:curBot.id,res:k,me,moves:g.history({verbose:true}).map(m=>({from:m.from,to:m.to,promotion:m.promotion})),notes:{...NOTES},log:log.slice()});GAMES.length=Math.min(GAMES.length,10);sv('chess.stats',ST);sv('chess.games',GAMES);renderHome()}
function review(id){const r=GAMES.find(x=>x.id===id);if(!r)return;const b=BOTS.find(y=>y.id===r.bot)||BOTS[0];TOK++;g=new Chess();r.moves.forEach(m=>g.move(m));me=r.me;flip=me==='b';sel=null;A=null;hs=0;vi=null;plan=[];busy=false;over=true;log=r.log||[];prevLen=-1;
 for(const k in NOTES)delete NOTES[k];Object.assign(NOTES,r.notes||{});curBot=null;$('on').textContent=b.name+' ('+b.elo+')';document.body.classList.add('rv');show('game');render()}
function setUser(n){USER=n;sv('chess.user',n);renderHome();$('un').textContent=n+' ('+USER_ELO+')'}
$('bt').onscroll=arrows;$('bl').onclick=()=>$('bt').scrollBy({left:-($('bt').clientWidth+12),behavior:'smooth'});$('br').onclick=()=>$('bt').scrollBy({left:$('bt').clientWidth+12,behavior:'smooth'});
$('bt').onclick=e=>{const p=e.target.closest('.play');if(p)playBot(BOTS.find(b=>b.id===p.dataset.b))};
$('pgl').onclick=e=>{const b=e.target.closest('.gl');if(b)review(+b.dataset.g)};
$('hgo').onclick=()=>{const n=$('hin').value.trim().slice(0,16);if(!n){$('hin').focus();return}setUser(n);$('hello').hidden=true};
$('hin').onkeydown=e=>{if(e.key==='Enter')$('hgo').click()};
renderHome();if(USER)$('un').textContent=USER+' ('+USER_ELO+')';else $('hello').hidden=false;
