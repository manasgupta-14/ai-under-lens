import { useEffect, useRef } from 'react'
import { calm as isCalm } from '../calm.js'

export default function Net() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, h = c.parentElement, g = c.getContext('2d'), calm = isCalm()
    if (calm) return
    let raf
    const P = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), u: (Math.random() - .5) * .0008, v: (Math.random() - .5) * .0008 }))
    function loop() {const W=h.clientWidth,H=h.clientHeight;if(c.width!==W||c.height!==H){c.width=W;c.height=H}g.clearRect(0,0,W,H);g.fillStyle=g.strokeStyle='#60a5fa';
const Q=P.map(p=>{if(!calm){p.x=(p.x+p.u+1)%1;p.y=(p.y+p.v+1)%1}return[p.x*W,p.y*H]});
Q.forEach((a,i)=>{g.globalAlpha=.7;g.beginPath();g.arc(a[0],a[1],1.8,0,7);g.fill();for(let j=i+1;j<Q.length;j++){const d=Math.hypot(a[0]-Q[j][0],a[1]-Q[j][1]);if(d<130){g.globalAlpha=(1-d/130)*.45;g.beginPath();g.moveTo(...a);g.lineTo(...Q[j]);g.stroke()}}});
if(!calm)raf=requestAnimationFrame(loop)}
    loop()
    return () => cancelAnimationFrame(raf)
  }, [])
  return <canvas ref={ref} className="net" aria-hidden="true" />
}
