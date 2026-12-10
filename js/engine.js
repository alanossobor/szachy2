/* engine.js — silnik: ocena pozycji, przeszukiwanie, scoreAll */
/* ---- silnik ---- */
function ev(x){const b=x.board();let s=0;
 for(let r=0;r<8;r++)for(let c=0;c<8;c++){const p=b[r][c];if(!p)continue;
  const cd=3.5-Math.max(Math.abs(r-3.5),Math.abs(c-3.5));let v=V[p.type];
  if(p.type==='p')v+=cd*4+(p.color==='w'?6-r:r-1)*6;else if(p.type==='n')v+=cd*12;else if(p.type==='b')v+=cd*6;
  else if(p.type==='k'&&(r===0||r===7)&&(c<2||c>5))v+=18;
  s+=p.color==='w'?v:-v}
 return x.turn()==='w'?s:-s}
const ordr=m=>(m.captured?1000+10*V[m.captured]-V[m.piece]/10:0)+(m.promotion?800:0);
function qs(x,a,b,d){const st=ev(x);if(d===0||st>=b)return st;if(st>a)a=st;
 const ms=x.moves({verbose:true}).filter(m=>m.captured||m.promotion).sort((p,q)=>ordr(q)-ordr(p));
 for(const m of ms){x.move(m);const s=-qs(x,-b,-a,d-1);x.undo();if(s>=b)return s;if(s>a)a=s}return a}
function ab(x,d,a,b,ply){const ms=x.moves({verbose:true});
 if(!ms.length)return x.in_check()?-30000+ply:0;
 if(d===0)return qs(x,a,b,3);
 ms.sort((p,q)=>ordr(q)-ordr(p));
 for(const m of ms){x.move(m);const s=-ab(x,d-1,-b,-a,ply+1);x.undo();if(s>=b)return b;if(s>a)a=s}return a}
function scoreAll(g0,depth,exact,token,cb,sync){const x=new Chess(g0.fen());
 const ms=x.moves({verbose:true}).sort((p,q)=>ordr(q)-ordr(p)),res=[];let best=-1e9,i=0;
 const one=()=>{const m=ms[i++];x.move(m);const s=-ab(x,depth-1,-1e5,exact?1e5:-best,1);x.undo();res.push({m,s});if(s>best)best=s};
 const fin=()=>{res.sort((p,q)=>q.s-p.s);cb(res)};
 if(sync){while(i<ms.length)one();return fin()}
 (function st(){if(token!==TOK)return;const t=Date.now();while(i<ms.length&&Date.now()-t<40)one();i<ms.length?setTimeout(st,0):fin()})()}


