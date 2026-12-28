let cancel: (()=>void)|undefined
export function celebrateName(field:HTMLSelectElement){
  cancel?.()
  if(!field.value || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)return
  const box=field.getBoundingClientRect(), w=box.width+160,h=260
  const scale=Math.min(devicePixelRatio,2)
  canvas.width=w*scale;canvas.height=h*scale
  canvas.setAttribute('aria-hidden','true')
  canvas.style.cssText='position:fixed;pointer-events:none;z-index:9999;width:'+w+'px;height:'+h+'px;left:'+(box.left-80)+'px;top:'+(box.top-125)+'px'
  document.body.append(canvas)
  ctx.scale(scale,scale)
  const sparks=Array.from({length:96},(_,i)=>{
    const side=i%2, angle=i*Math.PI/48+side*.2
    const r=(i%4<2?77:51)*(0.85+Math.random()*.25)
    return {x:80+box.width*(side ? .84 : .16),y:side?109:130,dx:Math.cos(angle)*r,dy:Math.sin(angle)*r,delay:side*165+Math.random()*70,color:['#e99709','#dd4032','#ffbe24','#008d85','#ff7051'][i%5]}
  })
  let frame=0
  cancel=()=>{cancelAnimationFrame(frame);canvas.remove();cancel=undefined}
  const start=performance.now()
  function draw(now:number){
    if(now-start>1250 || !field.isConnected){cancel?.();return}
    ctx!.clearRect(0,0,w,h)
    for(const p of sparks){
      const t=(now-start-p.delay)/1000
      if(t<0||t>1)continue
      const f=1-(1-t)**3, tail=1-(1-Math.max(0,t-.105))**3
      ctx!.globalAlpha=Math.min(1,(1-t)*2.2)
      ctx!.strokeStyle=p.color;ctx!.lineWidth=3-1.5*t;ctx!.lineCap='round'
      ctx!.beginPath()
      ctx!.moveTo(p.x+p.dx*tail,p.y+p.dy*tail+40*t*t)
      ctx!.lineTo(p.x+p.dx*f,p.y+p.dy*f+40*t*t+3*t)
      ctx!.stroke()
    }
    frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
}
