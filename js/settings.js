/* settings.js — poziom przeciwnika i kolor (localStorage) */
const LVL={1:400,2:600,3:800,4:1000,5:1200,6:1400,7:1500},SET='chessCoach.set';
const ue=()=>{$('on').textContent='Computer ('+LVL[$('lv').value]+')'};
try{const t=JSON.parse(localStorage.getItem(SET)||'{}');if(t.l)$('lv').value=t.l;if(t.c)$('cl').value=t.c}catch(e){}
$('lv').onchange=()=>{ue();try{localStorage.setItem(SET,JSON.stringify({l:$('lv').value,c:$('cl').value}))}catch(e){}};
$('cl').onchange=$('lv').onchange;ue();
const USER_ELO=800;$('un').textContent='You ('+USER_ELO+')'; /* placeholder – no rating system yet */
