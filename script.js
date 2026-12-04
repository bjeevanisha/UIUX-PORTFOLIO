addEventListener('load',()=>setTimeout(()=>document.getElementById('loader').classList.add('off'),600));
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches,cube=document.getElementById('cube');let mx=0,my=0,t=0;
if(cube){addEventListener('mousemove',e=>{mx=(e.clientX/innerWidth-.5)*40;my=(e.clientY/innerHeight-.5)*-40});
(function f(){if(!rm)t+=.35;const y=Math.sin(t/20)*12;cube.style.transform=`translateY(${y}px) rotateX(${-25+my+t*.6}deg) rotateY(${t+mx}deg) rotateZ(${Math.sin(t/60)*6}deg)`;requestAnimationFrame(f)})()}
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&(x.target.classList.add('in'),io.unobserve(x.target))),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const mb=document.getElementById('mb'),nv=document.getElementById('nv');mb.onclick=()=>mb.setAttribute('aria-expanded',nv.classList.toggle('open'));nv.onclick=e=>e.target.tagName=='A'&&nv.classList.remove('open');
const cu=document.getElementById('cur');addEventListener('mousemove',e=>cu.style.transform=`translate(${e.clientX-9}px,${e.clientY-9}px)`);
document.querySelectorAll('a[href$=".html"]').forEach(a=>a.onclick=e=>{e.preventDefault();document.body.style.cssText='opacity:0;transition:opacity .4s';setTimeout(()=>location=a.href,400)});
/* floating dots + click bursts */
(()=>{const hero=document.querySelector('.hero'),box=document.getElementById('dots');if(!hero||!box)return;
const cols=['#e89a87','#c9bff0','#f6b9a8','#9d93d6','#e89a87','#e8c27a'],N=innerWidth<700?11:20,MAX=N+24,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let W,H,R=[],on=true,D=[];
const rects=()=>{const h=hero.getBoundingClientRect();W=h.width;H=h.height;R=[...hero.querySelectorAll('.ht > *')].map(e=>{const r=e.getBoundingClientRect();return{l:r.left-h.left,t:r.top-h.top,r:r.right-h.left,b:r.bottom-h.top}})};
const near=(x,y)=>{let best=null;for(const q of R){const nx=Math.max(q.l,Math.min(x,q.r)),ny=Math.max(q.t,Math.min(y,q.b)),d=Math.hypot(x-nx,y-ny);if(!best||d<best.d)best={d,nx,ny,q}}return best};
const put=d=>d.e.style.transform=`translate(${d.x-d.r}px,${d.y-d.r}px)`;
const add=(x,y,vx,vy,b)=>{const r=4+Math.random()*8,c=cols[D.length%6],e=document.createElement('i');e.style.cssText=`width:${r*2}px;height:${r*2}px;background:${c};opacity:${.7+Math.random()*.3};box-shadow:0 0 ${r*1.6}px ${c}88`;box.appendChild(e);const d={e,r,x,y,vx,vy,ph:Math.random()*9,b:b||0};D.push(d);put(d);if(D.length>MAX)D.splice(N,1)[0].e.remove()};
rects();for(let i=0;i<N;i++){let x,y,k=0;do{x=Math.random()*W;y=Math.random()*H;k++}while(k<80&&near(x,y)&&near(x,y).d<40);const a=Math.random()*6.28,s=.18+Math.random()*.25;add(x,y,Math.cos(a)*s,Math.sin(a)*s)}
if(reduce)return;
hero.addEventListener('pointerdown',e=>{const h=hero.getBoundingClientRect();for(let k=0;k<8;k++){const a=Math.random()*6.28,s=.7+Math.random()*1.1;add(e.clientX-h.left,e.clientY-h.top,Math.cos(a)*s,Math.sin(a)*s,2)}window.sparkle&&sparkle(e.clientX,e.clientY,10)});
new IntersectionObserver(e=>on=e[0].isIntersecting).observe(hero);addEventListener('resize',rects);let f=0;
(function loop(){requestAnimationFrame(loop);if(!on||document.hidden)return;if(++f%40==0)rects();
for(const d of D){d.ph+=.01;d.vx+=Math.cos(d.ph)*.0015;d.vy+=Math.sin(d.ph*1.3)*.0015;const n=near(d.x,d.y),m=d.r+40;
if(n&&n.d<m){let dx=d.x-n.nx,dy=d.y-n.ny,l=Math.hypot(dx,dy);if(l<.01){dx=d.x-(n.q.l+n.q.r)/2;dy=d.y-(n.q.t+n.q.b)/2;l=Math.hypot(dx,dy)||1}const g=(1-n.d/m)*.05;d.vx+=dx/l*g;d.vy+=dy/l*g;if(n.d<d.r+6){d.x+=dx/l*.8;d.y+=dy/l*.8}}
d.b*=.985;let s=Math.hypot(d.vx,d.vy)||.01;const t=Math.min(.5+d.b,Math.max(.16,s));d.vx*=t/s;d.vy*=t/s;d.x+=d.vx;d.y+=d.vy;
if(d.x<d.r||d.x>W-d.r){d.vx*=-1;d.x=Math.min(W-d.r,Math.max(d.r,d.x))}if(d.y<d.r||d.y>H-d.r){d.vy*=-1;d.y=Math.min(H-d.r,Math.max(d.r,d.y))}put(d)}})()})();
/* sparkle trail on nav, hero and swipes */
(()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const fx=document.createElement('div');fx.id='fx';document.body.appendChild(fx);const C=['#e89a87','#c9bff0','#e8c27a','#f6b9a8','#9d93d6'];let live=0,last=0;
window.sparkle=(x,y,n)=>{for(let k=0;k<n&&live<70;k++){live++;const p=document.createElement('i');p.className='spark'+(k%3?'':' r');p.style.cssText=`left:${x+Math.random()*16-8}px;top:${y+Math.random()*16-8}px;--z:${5+Math.random()*7}px;--c1:${C[k%5]};--x:${Math.random()*50-25}px;--y:${Math.random()*50-10}px`;p.onanimationend=()=>{p.remove();live--};fx.appendChild(p)}};
const go=(x,y,n)=>{const t=performance.now();if(t-last>45){last=t;sparkle(x,y,n)}};
for(const s of ['.nav','.hero'])document.querySelector(s)?.addEventListener('pointermove',e=>go(e.clientX,e.clientY,2));
addEventListener('touchmove',e=>{const t=e.touches[0];go(t.clientX,t.clientY,3)},{passive:true});addEventListener('touchstart',e=>{const t=e.touches[0];sparkle(t.clientX,t.clientY,6)},{passive:true})})();
/* about glitter */
(()=>{const s=document.getElementById('about'),g=document.getElementById('glit');if(!s||!g)return;const C=['#e89a87','#c9bff0','#e8c27a','#f6b9a8'],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mk=(c,cls)=>{const i=document.createElement('i');if(cls)i.className=cls;i.style.cssText=c;return i};
for(let k=0;k<(innerWidth<700?14:26);k++)g.appendChild(mk(`left:${Math.random()*100}%;top:${Math.random()*100}%;--z:${3+Math.random()*4}px;--c1:${C[k%4]};--d:${4+Math.random()*5}s;--dl:${-Math.random()*8}s;--x:${Math.random()*20-10}px;--y:${-6-Math.random()*14}px`));
if(reduce)return;let last=0,live=0;const burst=(e,n)=>{const r=s.getBoundingClientRect();for(let k=0;k<n&&live<36;k++){live++;const p=mk(`left:${e.clientX-r.left+Math.random()*14-7}px;top:${e.clientY-r.top+Math.random()*14-7}px;--z:${4+Math.random()*4}px;--c1:${C[k%4]};--x:${Math.random()*30-15}px;--y:${Math.random()*30-6}px`,'spark');p.onanimationend=()=>{p.remove();live--};g.appendChild(p)}};
s.addEventListener('pointermove',e=>{const t=performance.now();if(t-last>70){last=t;burst(e,1)}});s.addEventListener('pointerdown',e=>burst(e,4))})();/* lamp / theme */
(()=>{const lamp=document.getElementById('lamp'),d=document.documentElement;lamp.onclick=()=>{const dark=d.dataset.theme!=='dark';d.classList.add('tx');lamp.classList.add('pull');setTimeout(()=>lamp.classList.remove('pull'),240);d.dataset.theme=dark?'dark':'light';lamp.setAttribute('aria-pressed',dark);setTimeout(()=>d.classList.remove('tx'),750)}})();
/* scrapbook book */
(()=>{const sp=document.querySelector('#bk .sp'),mv=document.getElementById('mv'),bc=document.getElementById('bc');if(!sp)return;const lv=[...sp.children],pgs=[...sp.querySelectorAll('.pg')].slice(0,7),mq=matchMedia('(max-width:760px)'),nm=['Cover','Pages 2–3','Pages 4–5','Pages 6–7','The end'];let k=0,m=0;lv.forEach((l,i)=>l.style.zIndex=4-i);
const show=()=>{if(mq.matches){mv.innerHTML='';mv.appendChild(pgs[m].cloneNode(true));bc.textContent=`${m+1} / 7`}else{sp.className='sp s'+k;bc.textContent=nm[k]}};
const go=d=>{if(mq.matches){m=Math.max(0,Math.min(6,m+d))}else{if(k+d<0||k+d>4)return;const i=d>0?k:k-1,l=lv[i];l.classList.toggle('f',d>0);setTimeout(()=>l.style.zIndex=d>0?i+1:4-i,450);k+=d}show()};
document.getElementById('bn').onclick=()=>go(1);document.getElementById('bp').onclick=()=>go(-1);
lv.forEach(l=>l.addEventListener('click',e=>{if(e.target.closest('a,button'))return;go(l.classList.contains('f')?-1:1)}));
document.getElementById('rd').onclick=e=>{e.stopPropagation();[0,1,2,3].forEach(i=>setTimeout(()=>go(-1),i*280))};
mv.onclick=e=>{if(!e.target.closest('a,button'))go(1)};mq.addEventListener('change',show);show()})();
