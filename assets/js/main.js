
// Paste a form service URL (e.g. Formspree) here to receive submissions.
const FORM_ENDPOINT="";
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),root=document.documentElement;
$('#theme').onclick=()=>{const t=root.dataset.theme==='dark'?'light':'dark';root.dataset.theme=t;try{localStorage.setItem('mode',t)}catch(e){}};
$('#menu').onclick=()=>$('nav').classList.toggle('open');
document.body.append($('#theme'));
const lens=$('.lens');if(lens)lens.onpointermove=e=>{const r=lens.getBoundingClientRect();lens.style.setProperty('--x',e.clientX-r.left+'px');lens.style.setProperty('--y',e.clientY-r.top+'px')};
function scroll(){const h=root.scrollHeight-innerHeight;$('#prog').style.width=(h?scrollY/h*100:0)+'%';const s=$('.steps');if(s){const r=s.getBoundingClientRect();s.style.setProperty('--p',Math.max(0,Math.min(100,(innerHeight*.7-r.top)/r.height*100))+'%');s.querySelectorAll('li').forEach(l=>l.classList.toggle('on',l.getBoundingClientRect().top<innerHeight*.7))}}
addEventListener('scroll',scroll,{passive:true});scroll();
$$('[data-f]').forEach(b=>b.onclick=()=>{$$('[data-f]').forEach(x=>x.classList.toggle('ghost',x!==b));$$('[data-c]').forEach(c=>c.hidden=b.dataset.f!=='All'&&c.dataset.c!==b.dataset.f)});
const f=$('form');if(f)f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f),o=$('output');
if(FORM_ENDPOINT){try{const r=await fetch(FORM_ENDPOINT,{method:'POST',body:d,headers:{Accept:'application/json'}});if(!r.ok)throw 0;o.textContent='Received, thanks.';f.reset()}catch(x){o.textContent='It did not go through. Please check your internet and retry.'}return}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([[...d].map(x=>x.join(': ')).join('\n')]));a.download='inquiry.txt';a.click();o.textContent='A copy is on your device. It has not been submitted.'};

const cv=$('#orbit');if(cv){const g=cv.getContext('2d'),names=['Tech','Commerce','Safety','Legal','People','Ventures'],still=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2;
let mx=0,my=0,ex=0,ey=0;cv.onpointermove=e=>{mx=e.offsetX/cv.clientWidth-.5;my=e.offsetY/cv.clientHeight-.5};cv.onpointerleave=()=>mx=my=0;
const dots=Array.from({length:240},(_,i)=>{const y=1-2*(i+.5)/240,r=Math.sqrt(1-y*y),a=i*2.39996;return[Math.cos(a)*r,y,Math.sin(a)*r]});
const disc=(x,y,r,f,a=1)=>{g.globalAlpha=a;g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.globalAlpha=1};
function draw(ms){const t=still?2:ms/1000,w=cv.clientWidth,d=devicePixelRatio||1,n=Math.round(w*d);if(cv.width!==n)cv.width=cv.height=n;
const s=getComputedStyle(cv),ink=s.color,card=s.getPropertyValue('--card'),c=w/2,R=w*.21;ex+=(mx-ex)*.05;ey+=(my-ey)*.05;
g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,w);g.save();g.translate(c+ex*24,c+ey*24);
let q=g.createRadialGradient(0,0,0,0,0,w*.46);q.addColorStop(0,'#6366f1aa');q.addColorStop(.45,'#3b82f633');q.addColorStop(1,'#3b82f600');disc(0,0,w*.46,q);
for(let i=0;i<3;i++){const p=(t*.25+i/3)%1;g.globalAlpha=(1-p)*.5;g.strokeStyle='#60a5fa';g.beginPath();g.arc(0,0,R+p*w*.24,0,TAU);g.stroke()}g.globalAlpha=1;
const ry=t*.35+ex*2,tx=.4+ey;dots.forEach(([x,y,z])=>{const X=x*Math.cos(ry)+z*Math.sin(ry),Z=z*Math.cos(ry)-x*Math.sin(ry),Y=y*Math.cos(tx)-Z*Math.sin(tx),D=(y*Math.sin(tx)+Z*Math.cos(tx)+1)/2;disc(X*R,Y*R,.6+D*1.7,D>.6?'#93c5fd':'#6366f1',.2+D*.8)});
g.strokeStyle='#60a5fa';g.lineWidth=2;g.beginPath();g.arc(0,0,R*1.12,0,TAU);g.stroke();
g.lineWidth=6;g.strokeStyle='#6366f1';for(let i=0;i<3;i++){g.beginPath();g.arc(0,0,R*1.22,t*.7+i*TAU/3,t*.7+i*TAU/3+1.1);g.stroke()}
const rx=w*.39,rh=w*.17;[-.5,.5].forEach((tilt,k)=>{g.save();g.rotate(tilt);g.lineWidth=1;g.strokeStyle='#60a5fa55';g.beginPath();g.ellipse(0,0,rx,rh,0,0,TAU);g.stroke();
const a=t*(k?-1.1:1.3);for(let j=0;j<18;j++){const b=a-j*(k?-.05:.05);disc(Math.cos(b)*rx,Math.sin(b)*rh,4.5-j*.22,'#93c5fd',1-j/18)}g.restore()});
g.font='600 '+Math.max(11,w*.027)+'px "Space Grotesk",sans-serif';g.textAlign='center';g.textBaseline='middle';
names.map((name,i)=>{const a=i/6*TAU+t*.25;return{name,x:Math.cos(a)*w*.36,y:Math.sin(a)*w*.36,z:(Math.sin(a*2+t)+1)/2}}).forEach(p=>{const k=.9+p.z*.18,tw=g.measureText(p.name).width+28;
g.save();g.translate(p.x,p.y);g.scale(k,k);g.shadowColor='#3b82f6';g.shadowBlur=8+p.z*16;g.beginPath();g.roundRect(-tw/2,-17,tw,34,17);g.fillStyle=card;g.fill();g.shadowBlur=0;g.strokeStyle='#3b82f6';g.lineWidth=1.2;g.stroke();g.fillStyle=ink;g.fillText(p.name,0,1);g.restore()});
g.restore();if(!still)requestAnimationFrame(draw)}
requestAnimationFrame(draw);if(still)$('#theme').addEventListener('click',()=>requestAnimationFrame(draw))}

const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm){
$$('.hero h1').forEach(h=>h.innerHTML=h.textContent.split(' ').map((w,i)=>`<span class="w" style="animation-delay:${i*.09}s">${w}</span>`).join(' '));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add(e.target.tagName==='H2'?'seen':'in');io.unobserve(e.target);if(e.target.classList.contains('rv'))setTimeout(()=>e.target.classList.remove('rv','in'),1500)}}),{threshold:.15});
$$('h2').forEach(h=>io.observe(h));$$('.card,details,form').forEach((el,i)=>{el.classList.add('rv');el.style.transitionDelay=i%3*.12+'s';io.observe(el)});
$$('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.2}px,${(e.clientY-r.top-r.height/2)*.35}px)`};b.onpointerleave=()=>b.style.transform=''})}
$$('.hero').forEach(h=>{const c=document.createElement('canvas');c.className='net';c.setAttribute('aria-hidden','true');h.prepend(c);const g=c.getContext('2d'),m={x:-999,y:-999};
const P=Array.from({length:70},()=>({x:Math.random(),y:Math.random(),u:(Math.random()-.5)*.0008,v:(Math.random()-.5)*.0008}));
h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top});
(function loop(){const W=h.clientWidth,H=h.clientHeight;if(c.width!==W||c.height!==H){c.width=W;c.height=H}g.clearRect(0,0,W,H);g.fillStyle=g.strokeStyle='#60a5fa';
const Q=P.map(p=>{if(!calm){p.x=(p.x+p.u+1)%1;p.y=(p.y+p.v+1)%1}return[p.x*W,p.y*H]});
Q.forEach((a,i)=>{g.globalAlpha=.7;g.beginPath();g.arc(a[0],a[1],1.8,0,7);g.fill();for(let j=i+1;j<Q.length;j++){const d=Math.hypot(a[0]-Q[j][0],a[1]-Q[j][1]);if(d<130){g.globalAlpha=(1-d/130)*.45;g.beginPath();g.moveTo(...a);g.lineTo(...Q[j]);g.stroke()}}});
if(!calm)requestAnimationFrame(loop)})()});

// Motion layer
(()=>{
const el=(c,p=document.body)=>{const d=document.createElement('div');d.className=c;p.append(d);return d};
const page=location.pathname.split('/').pop()||'index.html';
$$('nav a').forEach(a=>{if(a.getAttribute('href').split('/').pop()===page)a.setAttribute('aria-current','page')});
const foot=$('footer');if(foot){el('giant',foot).textContent='AI Under Lens ◎ AI Under Lens ◎ ';foot.lastChild.setAttribute('aria-hidden','true')}
const head=$('header');addEventListener('scroll',()=>head.classList.toggle('small',scrollY>40),{passive:true});
if(calm)return;
try{if(!sessionStorage.getItem('intro')){sessionStorage.setItem('intro',1);const i=el('iris');setTimeout(()=>i.remove(),1700)}}catch(e){}
const hero=$('.hero .wrap');addEventListener('scroll',()=>{if(hero&&scrollY<innerHeight){hero.style.transform=`translateY(${scrollY*.18}px)`;hero.style.opacity=1-scrollY/innerHeight*.8}},{passive:true});
const count=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;count.unobserve(e.target);const n=+e.target.dataset.n,s=performance.now();
(function f(t){const k=Math.max(0,Math.min(1,(t-s)/1400));e.target.textContent=Math.round(n*k);if(k<1)requestAnimationFrame(f)})(s)}));
$$('[data-n]').forEach(n=>count.observe(n));
document.addEventListener('click',e=>{const a=e.target.closest('a[href$=".html"]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||a.target)return;e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.href=a.href,280)});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));
})();

// Page intro: status pill and related topic tags in place of the boxed hero
(()=>{const hero=$('.hero');if(!hero||$('#orbit'))return;const wrap=hero.querySelector('.wrap'),page=location.pathname.split('/').pop();
const T={'about.html':['Proof','Questioning','Openness','Accountability'],'research.html':['Frame','Dig','Judge','Combine'],'conversations.html':['Startup makers','Scholars','Working experts','Decision makers'],'young-researchers.html':['Three months','4–6 hrs weekly','Work samples','Proof of completion'],'universities.html':['Spreading the word','Campus projects','Shared studies'],'industry.html':['Live issues','Viewpoints','Comments'],'refer.html':['Recommend a learner','Pass on the link'],'contact.html':['Our Studies','Campus','Businesses','Student Scholars'],'apply.html':['Your choice','No stipend','Three months','Every stream']};
const make=(c,text)=>{const e=document.createElement('div');e.className=c;e.textContent=text;return e};
wrap.prepend(make('pill','An early-stage effort based in Gurugram, India'));
const tags=make('tags','');(T[page]||[]).forEach(x=>{const s=document.createElement('span');s.textContent=x;tags.append(s)});wrap.append(tags)})();

// Animated line icon on each card
['M9 18h6M10 21h4M12 3a6 6 0 0 0-3 11v1h6v-1a6 6 0 0 0-3-11','M4 20V10M10 20V4M16 20v-7M22 20H2','M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4','M10 3a7 7 0 1 0 .1 0M15 15l6 6','M9 4a4 4 0 1 0 .1 0M2 21c0-9 14-9 14 0M17 5a4 4 0 0 1 0 7M19 15c2 1 3 3 3 6','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'].forEach((d,i,all)=>$$('.card').forEach((c,n)=>{if(n%all.length===i)c.insertAdjacentHTML('afterbegin',`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path pathLength="100" d="${d}"/></svg>`)}));

// Vertical timeline: the school opens in two halves, then the stages follow downwards
(()=>{const pin=$('.pin');if(!pin||calm)return;const list=pin.querySelector('.tl'),items=[...list.children];
const school=['<svg class="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19V15h16v4zM6 15v-4h13v4M5 11V7h13v4"/></svg>','<svg class="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/></svg>','<svg class="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/></svg>','<svg class="art" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0v-5M22 9v6"/></svg>'];
items.forEach((li,i)=>li.insertAdjacentHTML('afterbegin',school[i%4]));
const stage=document.createElement('div');stage.className='stage';list.before(stage);stage.append(list);
const b=`<svg class="school" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M5 21V10l7-5 7 5v11M10 21v-5h4v5M12 5V2h4v2h-4"/></svg>`;stage.insertAdjacentHTML('beforeend',`<div class="campus" aria-hidden="true"><div>${b}</div><div>${b}</div></div>`);
const half=stage.querySelectorAll('.campus>div');pin.classList.add('vert');pin.style.height=(items.length+1)*80+100+'vh';
const cl=v=>Math.max(0,Math.min(1,v)),set=()=>{const r=pin.getBoundingClientRect(),x=cl(-r.top/(r.height-innerHeight))*items.length,s=cl((x-.15)/.75),t=Math.min(items.length-1,Math.max(0,x-1)),k=Math.floor(t),pos=k+cl((t-k-.2)/.6),V=stage.clientHeight,H=V*.5;
half.forEach((h,i)=>{h.style.transform=`translateX(${(i?1:-1)*s*75}%) rotate(${(i?1:-1)*s*8}deg)`;h.style.opacity=1-s});list.style.opacity=s;list.style.transform=`scale(${.55+.45*s})`;
items.forEach((li,i)=>{li.style.height=H+'px';li.style.transform=`translateY(${V/2-H/2+(i-pos)*H}px)`;li.classList.toggle('now',i===Math.round(pos));li.style.setProperty('--o',cl(1-Math.abs(i-pos))*s)});list.style.setProperty('--p',cl(t/(items.length-1))*100+'%')};
addEventListener('scroll',set,{passive:true});addEventListener('resize',set);set()})();

// Stop the old magnetic pull so buttons press like buttons
$$('.btn').forEach(b=>{b.onpointermove=b.onpointerleave=null});

// MacBook card: the review is written out step by step
(()=>{const mac=$('.mac');if(!mac||calm)return;const q=s=>mac.querySelector(s),ask=q('.ask'),state=q('.state'),log=q('.log'),end=q('.verdict'),wait=ms=>new Promise(r=>setTimeout(r,ms));
const type=async(e,t,speed=24)=>{e.classList.add('writing');for(let i=1;i<=t.length;i++){e.textContent=t.slice(0,i);await wait(speed)}e.classList.remove('writing')};
const sets=[['Our AI knows it all.','how far does “all” really go?','look for trials, references and weak spots.','away from the slogan, towards proof.','Request evidence: who ran the test, on what, and where did it break?'],['Our system carries zero risk.','who is protected, and from what?','check outside reviews and records of failures.','from a vague promise to risks we can test.','Find out who inspected it and what dangers are still unsolved.'],['Any company can use it with success.','which firms have really tried it?','weigh outcomes, spending and setbacks.','from big words to actual examples.','Request real examples by name, the price and the source of the figures.']];
const run=async()=>{for(let n=0;;n++){const s=sets[n%sets.length];ask.textContent=state.textContent=end.textContent='';log.textContent='';await type(ask,s[0],45);
for(const[k,name]of['Thinking','Planning','Redirecting'].entries()){state.textContent=name+'…';state.classList.add('busy');await wait(900);const li=document.createElement('li');log.append(li);await type(li,name+': '+s[k+1])}
state.classList.remove('busy');state.textContent='Check finished';await type(end,s[4]);await wait(3800)}};
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();run()}},{threshold:.3}).observe(mac)})();

// Review window: the three window buttons
(()=>{const mac=$('.mac');if(!mac)return;mac.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const w=b.dataset.w;if(w==='max')mac.classList.toggle('max');else{mac.classList.remove('max');mac.classList.add(w)}});
mac.querySelector('.reopen').onclick=()=>mac.classList.remove('closed','min');
addEventListener('keydown',e=>{if(e.key==='Escape')mac.classList.remove('max')})})();
