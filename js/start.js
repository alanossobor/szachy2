/* start.js — app start + service worker registration */
if(typeof Chess==='undefined'){document.body.textContent='Could not load the chess library. Connect to the internet and reload.'}else{prog()}
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
