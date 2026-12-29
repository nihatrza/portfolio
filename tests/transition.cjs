const pp=require('puppeteer-core')
const assert=require('node:assert/strict')
;(async()=>{
 const b=await pp.launch({executablePath:process.env.CHROME_PATH,args:process.env.CI?['--no-sandbox','--disable-gpu']:[],ignoreDefaultArgs:['--disable-back-forward-cache']})
 try{
 for(const mobile of [false,true]){
  const p=await b.newPage()
  await p.setViewport({width:mobile?390:1366,height:mobile?844:768,isMobile:mobile,hasTouch:mobile})
  await p.setRequestInterception(true)
  p.on('request',r=>{
   if(r.isNavigationRequest()&&r.url().includes('/projects/'))setTimeout(()=>r.continue(),1000)
   else r.continue()
  })
  await p.goto('http://127.0.0.1:'+(process.env.PORT||8987)+'/?filter=2&tape=3&lang=az')
  await p.waitForSelector('.t[tabindex="0"]')
  if(mobile)await p.touchscreen.tap(195,410)
  else await p.mouse.click(683,395)
  await p.waitForSelector('.case')
  await new Promise(r=>setTimeout(r,1900))
  await p.evaluate(()=>{
   window.framesSeen=window.exposed=0
   addEventListener('pagehide',()=>sessionStorage.setItem('stats',JSON.stringify([framesSeen,exposed])))
   document.querySelector('.case').addEventListener('click',()=>{
    requestAnimationFrame(function check(){
     framesSeen++
     if(!sheet.open||!sheet.querySelector('.case'))exposed++
     requestAnimationFrame(check)
    })
   })
  })
  const pt=await p.$eval('.case',a=>{const r=a.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})
  if(mobile)await p.touchscreen.tap(...pt)
  else await p.mouse.click(...pt)
  await p.waitForSelector('header a[href*="tape="]')
  const stats=await p.evaluate(()=>JSON.parse(sessionStorage.stats))
  console.log({mobile,stats})
  await p.goBack()
  await p.waitForFunction(()=>!sheet.open&&!busy&&filter===2&&list[active]===3&&az,{timeout:4000})
  assert.ok(stats[0]>0)
  assert.equal(stats[1],0)
  await p.close()
 }
 }finally{await b.close()}
})()
