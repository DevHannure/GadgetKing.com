document.documentElement.dataset.bsTheme=document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
const $=s=>document.querySelectorAll(s),list=new Set;
function filter(g,q=''){let n=0;$('.item').forEach(e=>{const ok=(g==='all'||e.dataset.g===g)&&e.dataset.n.includes(q);e.classList.toggle('d-none',!ok);if(ok)n++});none.classList.toggle('d-none',n>0);$('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.f===g))}
$('[data-f]').forEach(b=>b.addEventListener('click',()=>{if(b.dataset.f!=='machines')filter(b.dataset.f)}));
function draw(){count.textContent=list.size;send.disabled=!list.size;document.getElementById('list').replaceChildren(...[...list].map(p=>{const li=document.createElement('li');li.className='list-group-item d-flex justify-content-between';li.textContent=p;const x=document.createElement('button');x.className='btn-close';x.ariaLabel='Remove';x.onclick=()=>{list.delete(p);draw()};li.append(x);return li}))}
$('.add').forEach(b=>b.onclick=()=>{list.add(b.dataset.p);draw();b.textContent='Added';setTimeout(()=>b.textContent='Add to enquiry',1200)});
send.onclick=()=>open('https://wa.me/917030232222?text='+encodeURIComponent('Hello Gadget King, please share wholesale prices for: '+[...list].join(', ')),'_blank','noopener');
filter('all');draw();
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>{const m=document.getElementById('menu');if(m.classList.contains('show'))bootstrap.Collapse.getOrCreateInstance(m).hide()}));