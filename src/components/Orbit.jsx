import { useEffect, useRef } from 'react'

export default function Orbit() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    let raf
const g=cv.getContext('2d'),names=['Technology','Business','Trust','Law','People','New ideas'],still=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2;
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
g.restore();if(!still)raf=requestAnimationFrame(draw)}
    raf = requestAnimationFrame(draw)
    const redraw = () => { if (still) raf = requestAnimationFrame(draw) }
    addEventListener('themechange', redraw)
    return () => { cancelAnimationFrame(raf); removeEventListener('themechange', redraw) }
  }, [])
  return <canvas id="orbit" ref={ref} role="img" aria-label="Six fields of AI study circling a spinning lens" />
}
