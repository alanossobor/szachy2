/* ui.js — icons (single-colour SVG), screen navigation, sliding nav pill (drag it or tap) */
const IC={"home": "M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z", "stats": "M6 20V11M12 20V4M18 20v-6", "learn": "M12 6c-2-1.5-5-2-8-1.5V19c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V4.5C17 4 14 4.5 12 6zM12 6v14", "more": "M4 7h16M4 12h16M4 17h16", "undo": "M9 14L4 9l5-5M4 9h9a6 6 0 0 1 0 12h-3", "clue": "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM16.5 16.5L21 21", "resign": "M5 21V4M5 4h11l-2 4 2 4H5", "back": "M15 5l-7 7 7 7", "chl": "M15 6l-6 6 6 6", "chr": "M9 6l6 6-6 6", "user": "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7", "bot": "M12 3v3M6 7h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 12v1M15 12v1M9.5 16h5", "analysis": "M4 19V5M4 19h16M8 15l4-4 3 3 5-6"};
document.querySelectorAll('[data-ic]').forEach(e=>e.insertAdjacentHTML('afterbegin',`<svg class="ic" viewBox="0 0 24 24"><path d="${IC[e.dataset.ic]}"/></svg>`));
document.addEventListener('touchstart',()=>{},{passive:true}); /* enables :active feedback on iOS */
const VW=['home','stats','learn','more','game','analysis'],NV=['home','stats','learn','more'],navBtns=[...document.querySelectorAll('#nav .bi')],navPill=$('pill'),navEl=$('nav');
const curView=()=>VW.find(x=>!$('v-'+x).hidden);
const PW=.85; /* pill width = 85% of a tab */
function navPlace(i,px,sc){const b=navBtns[i];if(!b||!b.offsetWidth)return;const w=b.offsetWidth*PW;navPill.style.width=w+'px';navPill.style.transform=`translateX(${px===undefined?b.offsetLeft+(b.offsetWidth-w)/2:px}px) scale(${sc||1})`}
function show(v){VW.forEach(x=>$('v-'+x).hidden=x!==v);navBtns.forEach(b=>b.classList.toggle('on',b.dataset.v===v));$('nav').hidden=v==='game'||v==='analysis';$('abar').hidden=v!=='game';if(NV.includes(v))navPlace(NV.indexOf(v));scrollTo(0,0)}
/* nav pill: follows the finger while dragging, glides to the chosen tab on release / tap */
let navDrag=null;const navNear=x=>{let k=0,d=1e9;navBtns.forEach((b,i)=>{const e=Math.abs(x-(b.offsetLeft+b.offsetWidth/2));if(e<d){d=e;k=i}});return k};
navEl.addEventListener('pointerdown',e=>{navDrag={x0:e.clientX,mv:false};navEl.setPointerCapture(e.pointerId)});
navEl.addEventListener('pointermove',e=>{if(!navDrag)return;const r=navEl.getBoundingClientRect();
 if(!navDrag.mv&&Math.abs(e.clientX-navDrag.x0)>6){navDrag.mv=true;navPill.classList.add('drag')}
 if(navDrag.mv){const bw=navBtns[0].offsetWidth,w=bw*PW,o=(bw-w)/2;navPlace(0,Math.min(navBtns[navBtns.length-1].offsetLeft+o,Math.max(navBtns[0].offsetLeft+o,e.clientX-r.left-w/2)),1.1);const k=navNear(e.clientX-r.left);navBtns.forEach((b,i)=>b.classList.toggle('on',i===k))}});
navEl.addEventListener('pointerup',e=>{if(!navDrag)return;const k=navNear(e.clientX-navEl.getBoundingClientRect().left);navPill.classList.remove('drag');navDrag=null;show(NV[k])});
navEl.addEventListener('pointercancel',()=>{if(!navDrag)return;navPill.classList.remove('drag');navDrag=null;show(curView())});
addEventListener('resize',()=>{const v=curView();if(NV.includes(v))navPlace(NV.indexOf(v))});addEventListener('load',()=>navPlace(0));navPlace(0);
$('back').onclick=()=>show('home');
$('ml0').onclick=()=>$('mc').scrollBy({left:-160,behavior:'smooth'});$('ml1').onclick=()=>$('mc').scrollBy({left:160,behavior:'smooth'});
