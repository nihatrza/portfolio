// Serve the site root on PORT, then run with puppeteer-core and CHROME_PATH.
const pp=require('puppeteer-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await pp.launch({executablePath:process.env.CHROME_PATH,args:process.env.CI?['--no-sandbox','--disable-gpu']:[]})
 const url='http://127.0.0.1:'+(process.env.PORT||8987)+'/'
 try{
 for(const mobile of [false,true]){
  const p=await browser.newPage()
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.setDefaultTimeout(6500)
  await p.setViewport({width:mobile?390:1366,height:mobile?844:768,isMobile:mobile,hasTouch:mobile})
  await p.emulateMediaFeatures([{name:'prefers-reduced-motion',value:process.env.MOTION?'no-preference':'reduce'}])
  const cdp=await p.createCDPSession()
  async function back(){
   if(!mobile)return p.goBack()
   // Emulate the history traversal triggered by a mobile back gesture.
   const {entries,currentIndex}=await cdp.send('Page.getNavigationHistory')
   await cdp.send('Page.navigateToHistoryEntry',{entryId:entries[currentIndex-1].id})
  }
  const click=selector=>mobile?p.tap(selector):p.click(selector)
  for(const group of [1,2]){
   await p.goto(url)
   await click('nav button:nth-of-type('+(group+1)+')')
   const local=mobile?group===2:group===1
   if(await p.evaluate(()=>az)!==local)await click('#lang')
   await p.waitForFunction(l=>az===l&&active>=0,{},local)
   await click('#next')
   await p.waitForFunction(()=>active===1&&Math.abs(s-T)<0.01)
   const id=await p.evaluate(()=>list[active])
   async function verify(f=group,l=local){
    await p.waitForFunction((f,id,l)=>location.pathname==='/'&&!sheet.open&&!busy&&filter===f&&az===l&&
      tabs[f].getAttribute('aria-pressed')==='true'&&list[active]===id&&
      document.querySelector('.t[tabindex="0"] i')?.dataset.tape===String(id),{},f,id,l)
   }
   let project
   for(const mode of ['close','panel-back','page-back','page-link']){
    await verify()
    if(mobile)await p.touchscreen.tap(195,410)
    else await p.mouse.click(683,395)
    await p.waitForSelector('.case')
    if(process.env.MOTION)await new Promise(r=>setTimeout(r,1750))
    if(mode==='close')await click('#closeBtn')
    else if(mode==='panel-back')await back()
    else{
     project=await p.$eval('.case',a=>a.href)
     await click('.case')
     await p.waitForSelector('header a[href*="tape="]')
     assert.equal(await p.evaluate(()=>document.documentElement.lang),local?'az':'en')
     if(mode==='page-back')await back()
     else await click('header a')
    }
    await verify()
    console.log(mobile?'mobile':'desktop',group,id,local,mode)
   }
   await p.goto(project)
   await click('header a')
   await verify(0)
   console.log('direct',id)
  }
  assert.deepEqual(errors,[])
  await p.close()
 }
 }finally{await browser.close()}
})()
