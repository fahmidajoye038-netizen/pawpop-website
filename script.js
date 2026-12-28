const IMG={"puppy": "puppy.jpg", "corgi": "corgi.jpg", "tulip": "tulip.jpg", "beach": "beach.jpg", "kittens": "kittens.jpg", "long": "long.jpg", "blue": "blue.jpg", "glass": "glass.jpg", "black": "black.jpg", "orange": "orange.jpg"};document.querySelectorAll("img[data-k]").forEach(e=>e.src=IMG[e.dataset.k]);
;
const $=id=>document.getElementById(id);
function route(){let h=location.hash.slice(1);if(!$(h)||$(h).tagName!='MAIN')h='home';document.querySelectorAll('main').forEach(m=>m.classList.toggle('on',m.id==h));document.querySelectorAll('nav a').forEach(x=>x.classList.toggle('on',x.hash=='#'+h));scrollTo(0,0)}
addEventListener('hashchange',route);route();
const P=PRODUCTS,C={};
let cat="All";function shop(c=cat){cat=c;const k=$("q").value.toLowerCase(),t=$("pet").value,o=+$("sort").value;let l=P.map((p,i)=>[p,i]).filter(([p])=>(c=='All'||p[1]==c)&&p[0].toLowerCase().includes(k)&&p[4].includes(t));if(o)l.sort((a,b)=>(a[0][2]-b[0][2])*o);
$('pr').innerHTML=l.map(([p,i])=>`<div class="card"><div class="pic ph tile"><span>${p[3]}</span></div>${p[6]?`<em>${p[6]}</em>`:''}<h3>${p[0]}</h3><p>${p[5]}<br><small>For ${p[4]}</small></p><p class="price">৳${p[2]}</p><button class="btn" data-add="${i}">Add to cart</button> <button class="btn alt" data-view="${i}">Details</button></div>`).join('')||'<p>No products match. Try another filter.</p>'}
function cart(){let t=0,r='';for(const i in C){if(!C[i])continue;t+=P[i][2]*C[i];r+=`<p>${P[i][0]} × ${C[i]} <button class="btn" data-rm="${i}">Remove one</button></p>`}$('cart').innerHTML=r?r+`<h3>Total ৳${t}</h3><button class="btn" id="co">Check out</button>`:'<p>Your cart is empty. Add a product above.</p>'}
['All','Food','Toys','Accessories','Care'].forEach(c=>{const b=document.createElement('button');b.className='btn';b.textContent=c;b.onclick=()=>shop(c);$('f').append(b)});shop('All');cart();
$('q').oninput=$('pet').onchange=$('sort').onchange=()=>shop();document.querySelectorAll('.bk').forEach(b=>b.onclick=()=>$('bk').querySelector('select').value=b.dataset.s);const dl=document.createElement('dialog');document.body.append(dl);
const INFO={Food:['Sizes: 500 g, 1 kg, 3 kg','Check the label for the right age and portion.'],Toys:['One size','Supervise play and replace damaged toys.'],Accessories:['Sizes: S, M, L','Measure your pet before choosing.'],Care:['250 ml bottle','Use only on pets and keep away from eyes.']};
addEventListener('click',e=>{const d=e.target.dataset;if(d.view){const p=P[d.view],n=INFO[p[1]];dl.innerHTML=`<h2 style="margin:0">${p[3]} ${p[0]}</h2><p>৳${p[2]} (sample)</p><p>${n[0]}<br>${n[1]}</p><button class="btn" data-add="${d.view}">Add to cart</button> <button class="btn" data-x="1">Close</button>`;dl.showModal()}if(d.x)dl.close();if(d.add){C[d.add]=(C[d.add]||0)+1;cart();e.target.textContent='Added ✓'}if(d.rm){C[d.rm]--;cart()}if(e.target.id=='co')$('cart').innerHTML='<p>This is a demo, so no order or payment was made.</p>';if(d.n)$('am').textContent='You picked '+d.n+'. This is a demo, so nothing was sent.'});
document.querySelectorAll('.demo').forEach(f=>f.onsubmit=e=>{e.preventDefault();f.querySelector('[role=status]').textContent=f.dataset.msg});
$('bk').onsubmit=e=>{e.preventDefault();$('bm').textContent='This is a demo, so no booking was sent.'};
let R=[];try{R=JSON.parse(localStorage.getItem('rem'))||[]}catch{}
function rem(){$('rl').textContent='';R.forEach((x,i)=>{const l=document.createElement('li'),b=document.createElement('button');l.textContent=x+' ';b.className='btn';b.textContent='Done';b.onclick=()=>{R.splice(i,1);rem()};l.append(b);$('rl').append(l)});try{localStorage.setItem('rem',JSON.stringify(R))}catch{}}
$('rf').onsubmit=e=>{e.preventDefault();R.push($('rt').value);$('rt').value='';rem()};rem();
;
/* COMPANY SETTINGS: change these for each client */
const E=t=>String(t).replace(/[<&]/g,c=>c=='<'?'&lt;':'&amp;');
document.documentElement.style.setProperty('--c',SITE.color);document.querySelector('nav b').textContent=SITE.name+' 🐾';document.title=SITE.name+': all-in-one pet care';
document.getElementById('rv').innerHTML=SITE.reviews.map(r=>`<div class="card"><p>★★★★★</p><p>${E(r[1])}</p><h3>${E(r[0])}</h3><small>Sample review</small></div>`).join('');
document.getElementById('loc').innerHTML=SITE.branches.map(b=>`<div class="card"><h3>📍 ${E(b[0])}</h3><p>${E(b[1])}<br>${E(SITE.hours)}</p><a class="btn" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.join(' '))}">View area on map</a></div>`).join('');
document.getElementById('ci').innerHTML=`<p>Phone: ${E(SITE.phone)}<br>Email: ${E(SITE.email)}<br>Hours: ${E(SITE.hours)}</p>`;
document.getElementById('cf').onsubmit=e=>{e.preventDefault();document.getElementById('cm').textContent='This is a demo, so no message was sent.'};
;
(()=>{const bar=document.getElementById('bar');
const par=()=>{const h=document.documentElement.scrollHeight-innerHeight;bar.style.transform=`scaleX(${h>0?scrollY/h:0})`;
if(!still)document.querySelectorAll('main.on .wide,main.on .svc img').forEach(i=>{const r=i.getBoundingClientRect();i.style.objectPosition=`50% ${Math.max(0,Math.min(100,100-(r.top+r.height/2)/innerHeight*100))}%`})};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
addEventListener('scroll',par,{passive:true});addEventListener('hashchange',par);par();
if(still||!('IntersectionObserver'in window))return;
const q='main h2,main .card,.svc,.gal img,.trust,main details,main form,.wide';
const o=new IntersectionObserver(l=>{let d=0;l.forEach(x=>{if(!x.isIntersecting)return;o.unobserve(x.target);const t=x.target,i=[...t.parentNode.children].indexOf(t);
const from=t.matches('.svc')?`translateX(${i%2?90:-90}px)`:t.matches('.gal img')?'scale(.7) rotate(-4deg)':'translateY(60px) scale(.96)';
t.classList.remove('wait');t.animate([{opacity:0,transform:from},{opacity:1,transform:'none'}],{duration:800,delay:d++*90,easing:'cubic-bezier(.2,.7,.2,1)',fill:'backwards'})})},{threshold:.08});
const add=()=>document.querySelectorAll(q).forEach(t=>{if(!t.dataset.sa){t.dataset.sa=1;t.classList.add('wait');o.observe(t)}});
add();new MutationObserver(add).observe(document.body,{childList:true,subtree:true})})();
