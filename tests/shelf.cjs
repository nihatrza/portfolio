// Run with puppeteer-core installed, CHROME_PATH set and a local static server on PORT.
const pp=require('puppeteer-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await pp.launch({executablePath:process.env.CHROME_PATH,args:['--disable-gpu',...(process.env.CI?['--no-sandbox']:[])]})
 try{
 const p=await browser.newPage()
 const url='http://127.0.0.1:'+(process.env.PORT||8987)+'/'
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 const resize=(width,height)=>p.setViewport({width,height})
 async function check(label){
  await p.waitForFunction(()=>!queued&&s===T&&Number.isInteger(s)&&W===innerWidth)
  const result=await p.evaluate(async()=>{
   const visible=boxes.filter(q=>!q.el.hidden).sort((a,b)=>a.v-b.v)
   const seen=new Set()
   let right=-Infinity,previous
   for(const q of visible){
    const expected=list[mod(q.v,list.length)]
    const front=q.v===s
    const face=front?q.b:q.a
    const img=face.querySelector('img')
    await img.decode()
    const rect=face.getBoundingClientRect()
    if(seen.has(expected)||previous!==undefined&&q.v!==previous+1)throw Error('duplicate or gap')
    if(q.i!==expected||q.a.querySelector('em').textContent!=='#'+pad(expected+1))throw Error('wrong label')
    if(!img.currentSrc.match(new RegExp('/'+(front?'c':'(?:small|s)')+expected+'[.]')))throw Error(img.currentSrc)
    if(!rect.width||rect.left<right-.5)throw Error('overlap '+expected+' '+(right-rect.left))
    if((front?q.a:q.b).getBoundingClientRect().width)throw Error('leaking face '+expected)
    if(+q.el.style.zIndex!==(front?100:90))throw Error('layer')
    seen.add(expected);previous=q.v;right=rect.right
   }
   if(!seen.has(list[active])||seen.size!==Math.min(list.length,boxes.length-2))throw Error('missing slots')
   return list[active]
  })
  console.log(label,result+1)
  return result
 }
 await resize(1366,768)
 await p.goto(url+'?tape=8')
 await check('initial')
 await resize(1760,768)
 await check('wide')
 await p.mouse.move(800,400)
 await p.mouse.wheel({deltaY:-7677})
 await p.waitForFunction(()=>T===-34)
 await check('movie regression')
 for(const [a,b] of [[1500,180],[180,1500]]){
  const start=await p.evaluate(()=>s)
  await p.mouse.move(a,390);await p.mouse.down()
  await p.mouse.move(b,390,{steps:5});await p.mouse.up()
  await check('fast drag')
  assert.equal(await p.evaluate(()=>s),start+Math.sign(a-b)*14)
 }
 for(const id of ['next','prev']){
  const old=await check('before click')
  await p.click('#'+id)
  assert.equal(await check(id),(old+(id==='next'?1:13))%14)
 }
 for(const n of [2,3,1]){
  await p.click('nav button:nth-of-type('+n+')')
  await p.waitForFunction(n=>filter===n-1,{},n)
  await check('filter '+n)
 }
 for(const size of [[1920,1080],[1366,768],[768,1024]]){await resize(...size);await check('resize')}
 for(const width of [360,390]){
  await p.setViewport({width,height:844,isMobile:true,hasTouch:true})
  await p.goto(url)
  await check('mobile')
  await p.tap('#next');await check('tap')
  await p.tap('#prev');await check('return')
  assert(await p.evaluate(()=>{
   const r=document.querySelector('nav').getBoundingClientRect()
   return Math.abs(r.left+r.right-innerWidth)<1&&tech.textContent.includes('Oracle\u00a0Cloud')&&getComputedStyle(prev).backgroundColor==='rgba(0, 0, 0, 0)'
  }))
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
