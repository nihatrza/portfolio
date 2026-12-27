// Circular windows expand while the artwork stays registered behind each one.
export function reveal(poster,image){
 const points=[[32,37,0],[72,67,120],[53,13,220],[19,84,300],[84,28,360],[55,95,420],[49,52,180]]
 const windows=[]
 for(const [x,y,delay] of points){
  const spot=document.createElement('div'),inside=document.createElement('div')
  spot.className='spot'
  spot.style.left=(x-115)+'%';spot.style.top=(y-115)+'%'
  spot.style.width=spot.style.height='230%'
  const copy=image.cloneNode()
  copy.style.cssText='width:43.47826%;height:43.47826%;left:'+(115-x)/2.3+'%;top:'+(115-y)/2.3+'%'
  inside.append(copy);spot.append(inside);poster.append(spot);windows.push(spot)
  const timing={delay:520+delay,duration:1250,fill:'both'}
  const scales=Array.from({length:64},(_,j)=>Math.max(.025,1-(1-j/63)**3))
  spot.animate(scales.map((v,j)=>({transform:'scale('+v+')',opacity:j?1:0})),timing)
  inside.animate(scales.map(v=>({transform:'scale('+1/v+')'})),timing)
 }
 setTimeout(()=>{image.style.opacity=1;windows.forEach(el=>el.remove())},1850)
}
