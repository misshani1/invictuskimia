/* Fungsi bersama: jam, kad dan pilihan bab */
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const babOf=id=>BAB.find(b=>b.id===id);
const label=b=>`Bab ${b.n}: ${b.nama}`;

function card(s,href,go){const b=babOf(s.bab);
 return `<a class="card" href="${esc(href)}"${/^https?:/.test(href)?' target="_blank" rel="noopener"':''}>${s.simbol?`<div class="art" style="background:${esc(s.warna||'#0b1f3a')}">${esc(s.simbol)}</div>`:''}
 <small>${b?esc(b.t)+' · '+esc(label(b)):''}</small><b>${esc(s.tajuk)}</b>${s.sub?`<span>${esc(s.sub)}</span>`:''}${s.ringkas?`<span>${esc(s.ringkas)}</span>`:''}<span class="go">${go} →</span></a>`}

/* Senarai pilihan bab + paparan kad. list = SIMULASI / EKSPERIMEN / VIDEO */
function babPicker(sel,out,list,go,what,key,hrefKey){
 const n=id=>list.filter(s=>s.bab===id).length;
 $(sel).innerHTML='<option value="">Semua bab</option>'+['Tingkatan 4','Tingkatan 5'].map(t=>`<optgroup label="${t}">${BAB.filter(b=>b.t===t).map(b=>`<option value="${b.id}">${esc(label(b))}${n(b.id)?` (${n(b.id)})`:''}</option>`).join('')}</optgroup>`).join('');
 const draw=()=>{const v=$(sel).value;const L=list.filter(s=>!v||s.bab===v);
  try{localStorage.setItem(key,v)}catch(e){}
  $(out).innerHTML=L.length?`<div class="grid">${L.map(s=>card(s,s[hrefKey||'fail'],go)).join('')}</div>`
   :`<div class="empty">${v?`Belum ada ${what} untuk ${esc(label(babOf(v)))}.`:`Belum ada ${what}.`} ${cap(what)} baharu akan ditambah di sini.</div>`};
 try{const s=localStorage.getItem(key);if(s!==null&&(!s||babOf(s)))$(sel).value=s}catch(e){}
 $(sel).onchange=draw;draw();
}
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);

/* Jam masa nyata (Asia/Kuala_Lumpur) */
const HARI=['AHAD','ISNIN','SELASA','RABU','KHAMIS','JUMAAT','SABTU'],BLN=['JANUARI','FEBRUARI','MAC','APRIL','MEI','JUN','JULAI','OGOS','SEPTEMBER','OKTOBER','NOVEMBER','DISEMBER'];
function tick(){
 const p={};new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',year:'numeric',month:'numeric',day:'numeric',weekday:'short',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'}).formatToParts(new Date()).forEach(x=>p[x.type]=x.value);
 const wd=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday);
 if($('#clkT'))$('#clkT').textContent=`${p.hour}:${p.minute}:${p.second}`;
 if($('#clkD'))$('#clkD').textContent=`${HARI[wd]}, ${p.day.padStart(2,'0')} ${BLN[+p.month-1]} ${p.year}`;
}
tick();setInterval(tick,1000);
