// One printed layer for all seven blots. The mask is static, so only
// composited opacity and scale change as the full poster appears.
export function reveal(poster,image){
 const print=image.cloneNode()
 const points=[[32,37],[72,67],[53,13],[19,84],[84,28],[55,95],[49,52]]
 print.style.maskImage=points.map(([x,y])=>
  'radial-gradient(ellipse 38% 32% at '+x+'% '+y+'%,#000 12%,transparent 97%)'
 ).join(',')
 poster.append(print)
 const intro=print.animate([
   {opacity:0,transform:'scale(.975)'},
   {opacity:1,transform:'scale(1)',offset:.72},
   {opacity:0,transform:'scale(1)'}
 ],{delay:480,duration:1320,easing:'ease-out',fill:'both'})
 image.style.opacity=1
 image.animate([{opacity:0},{opacity:1}],{delay:850,duration:740,fill:'both'})
 intro.onfinish=()=>print.remove()
}
