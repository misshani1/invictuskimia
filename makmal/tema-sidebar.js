/* Sidebar kaca dengan ikon comel untuk semua menu. Dimuat oleh setiap halaman. */
(function(){
 var s=document.currentScript,base=s.src.replace(/[^\/]*$/,'');
 var K='stroke="#17171c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
 var I={
  utama:'<svg viewBox="0 0 48 48" fill="none" '+K+'><path d="M6 23L24 7l18 16z" fill="#ff8fb1"/><path d="M10 23h28v18H10z" fill="#e9e5ff"/><path d="M20 41V30a4 4 0 0 1 8 0v11z" fill="#fde08a"/></svg>',
  buku:'<svg viewBox="0 0 48 48" fill="none" '+K+'><path d="M9 8h26a4 4 0 0 1 4 4v28H13a4 4 0 0 1-4-4z" fill="#8ab4ff"/><path d="M13 36h26v4H13a4 4 0 0 1 0-4z" fill="#fff"/><path d="M16 15h14M16 21h9"/><circle cx="37" cy="11" r="1" fill="#17171c"/></svg>',
  makmal:'<svg viewBox="0 0 48 48" fill="none" '+K+'><path d="M18 6h12M20 6v12L9 38a3 3 0 0 0 3 5h24a3 3 0 0 0 3-5L28 18V6" fill="#fff"/><path d="M13.5 31h21l4 8a3 3 0 0 1-3 4H12a3 3 0 0 1-3-4z" fill="#c8f0dc"/><circle cx="21" cy="36" r="1.6" fill="#17171c"/><circle cx="28" cy="38" r="1.2" fill="#17171c"/><path d="M38 8v6M35 11h6" stroke-width="2"/></svg>',
  video:'<svg viewBox="0 0 48 48" fill="none" '+K+'><rect x="5" y="10" width="38" height="28" rx="8" fill="#fde08a"/><path d="M20 17l11 7-11 7z" fill="#ff7a6b"/></svg>',
  praktis:'<svg viewBox="0 0 48 48" fill="none" '+K+'><rect x="9" y="8" width="30" height="35" rx="6" fill="#cfe0ff"/><rect x="17" y="4" width="14" height="8" rx="3" fill="#fde08a"/><path d="M16 26l5 5 11-11" stroke="#1f9d6b" stroke-width="3.4" fill="none"/></svg>'
 };
 var logo='<svg width="32" height="32" viewBox="0 0 48 48" fill="none" '+K+'><ellipse cx="24" cy="24" rx="19" ry="8" fill="none"/><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="19" ry="8" transform="rotate(120 24 24)"/><circle cx="24" cy="24" r="4.5" fill="#fde08a"/></svg>';
 var M=[['utama','Utama','index.html#buku','index'],['buku','Buku','index.html#buku','index#buku'],['makmal','Makmal','makmal-maya.html','makmal'],['video','Video','index.html#video','index#video'],['praktis','Praktis','index.html#praktis','index#praktis']];
 M.splice(0,1);M.unshift(['utama','Utama','index.html','index#']);
 function init(){
  var n=document.createElement('nav');n.className='hx-side';n.setAttribute('aria-label','Menu utama');
  n.innerHTML='<div class="hx-logo">'+logo+'</div>'+M.map(function(m){return '<a href="'+base+m[2]+'" data-k="'+m[3]+'">'+I[m[0]]+'<span>'+m[1]+'</span></a>'}).join('');
  document.body.appendChild(n);document.body.classList.add('hx-ada');
  var mn=document.getElementById('menu');if(mn)mn.classList.add('hx-menu');
  function mark(){
   var f=location.pathname.split('/').pop()||'index.html',h=location.hash.slice(1),isI=/^(index\.html)?$/.test(f),
    cur=!isI?(/sims|makmal|eksperimen|simulasi/.test(location.pathname)?'makmal':''):(h?'index#'+h:'index#');
   n.querySelectorAll('a').forEach(function(a){var k=a.dataset.k;
    var on=(k===cur);
    if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  }
  mark();addEventListener('hashchange',mark);
 }
 if(document.body)init();else addEventListener('DOMContentLoaded',init);
})();
