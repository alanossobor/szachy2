/* core.js — stałe, stan gry, drobne helpery */
const $=id=>document.getElementById(id);
const G={p:'♟\uFE0E',n:'♞\uFE0E',b:'♝\uFE0E',r:'♜\uFE0E',q:'♛\uFE0E',k:'♚\uFE0E'},V={p:100,n:320,b:330,r:500,q:900,k:0};
const NAME={p:'pawn',n:'knight',b:'bishop',r:'rook',q:'queen',k:'king'};
const LB=[[10,'Best','b','★'],[50,'Good','g','✓'],[120,'Inaccuracy','i','?!'],[300,'Mistake','m','?'],[1e9,'Blunder','x','??']];
const LV={1:{d:1,n:450,r:.35},2:{d:1,n:260,r:.12},3:{d:1,n:120,r:0},4:{d:2,n:140,r:0},5:{d:2,n:60,r:0},6:{d:2,n:20,r:0},7:{d:3,n:0,r:0}},PL={N:'S',B:'G',R:'W',Q:'H'};
let g,me='w',flip=false,sel=null,A=null,hs=0,busy=false,TOK=0,log=[],prevLen=-1,over=false,hints=0,SAMPLE=null,vi=null,plan=[],psel=null,pm=false,LM=null;
const gl=c=>`<svg class="pi"><use href="#pc-${c.toLowerCase()}"/></svg>`;
const pl=s=>s.replace(/^[NBRQK]/,gl).replace(/=([NBRQ])/,(m,x)=>'='+gl(x));
const fig=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/\b([NBRQK])(?=[a-h]?[1-8]?x?[a-h][1-8])/g,(m,x)=>gl(x));
const fmt=s=>Math.abs(s)>29000?(s>0?'mate for you':'mate for opponent'):(s>0?'+':'')+(s/100).toFixed(1);
/* piece sprite (SVG, 800-unit design grid; colours come from CSS: .w/.k .pc, .pi) */
const BASE='M349 368A82 82 0 0 0 451 368C462 452 492 534 530 600L432 600C416 555 406 520 400 492C394 520 384 555 368 600L270 600C308 534 338 452 349 368Z',P=d=>`<path d="${d}"/>`,PSET={p:'<circle cx="400" cy="264" r="65"/>'+P('M349 348A82 82 0 0 0 451 348C462 440 492 530 530 600L432 600C416 555 406 520 400 492C394 520 384 555 368 600L270 600C308 530 338 440 349 348Z'),
n:P('M435 195C476 232 494 294 476 358C434 342 396 342 356 358L278 358C262 358 258 338 272 326L378 238C396 222 414 206 435 195Z')+P('M352 378C394 362 434 362 472 378C464 458 492 536 530 600L432 600C416 555 406 520 400 492C394 520 384 555 368 600L270 600C312 534 342 456 352 378Z'),
b:P('M400 185C448 228 468 278 456 322L412 278L394 296L446 348C416 368 384 368 352 346C332 296 350 232 400 185Z')+P(BASE),
q:'<circle cx="400" cy="176" r="22"/>'+P('M304 232C332 254 356 266 378 268L400 212L422 268C444 266 468 254 496 232C482 282 458 326 436 352C412 362 388 362 364 352C342 326 318 282 304 232Z')+P(BASE),
r:P('M290 210L368 210L368 258L432 258L432 210L510 210L510 304C482 332 458 348 438 354C412 362 388 362 362 354C342 348 318 332 290 304Z')+P(BASE),
k:P('M384 155L416 155L416 188L448 188L448 218L416 218L416 250L384 250L384 218L352 218L352 188L384 188Z')+P('M312 288C356 264 444 264 488 288L472 356C464 445 488 532 535 600L432 600C416 555 406 520 400 492C394 520 384 555 368 600L265 600C312 532 336 445 328 356Z')};
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+Object.keys(PSET).map(k=>`<symbol id="pc-${k}" viewBox="250 140 300 480">${PSET[k]}</symbol>`).join('')+'</svg>');
