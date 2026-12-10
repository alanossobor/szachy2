/* analysis.js — Analysis screen: every move with its coach note; tap a move to jump to that position */
function renderAnalysis(){const H=g?g.history():[],ann={};log.forEach(e=>ann[e.ply]=e);
 $('an').innerHTML=H.length?H.map((s,i)=>`<div class="ar" data-i="${i}"><b>${Math.floor(i/2)+1}${i%2?'…':'.'} ${pl(s)}${ann[i]?' '+ann[i].sym:''}</b><div class="nt">${NOTES[i]||''}</div></div>`).join(''):'<div class="mut" style="padding:24px 6px">No moves yet.</div>'}
$('abn').onclick=()=>{renderAnalysis();show('analysis')};
$('anb').onclick=()=>show('game');
$('an').onclick=e=>{const m=e.target.closest('.ar');if(!m)return;const v=+m.dataset.i+1;vi=v===nPly()?null:v;sel=null;show('game');render()};
