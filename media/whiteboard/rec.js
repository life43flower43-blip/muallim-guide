// تسجيل قالب السبورة بدقة 1080×1920 (يوتيوب شورتس): node rec.js q3-bloom.html
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const D=__dirname;
const W=1080,H=1920;
const c=await b.newContext({viewport:{width:W,height:H},recordVideo:{dir:D+'/out',size:{width:W,height:H}}});
const p=await c.newPage();
await p.goto('file://'+D+'/'+(process.argv[2]||'q3-bloom.html')+'?z=1.5');
await p.waitForFunction(()=>window.DONE===true,null,{timeout:180000,polling:500});
const path=await p.video().path();await c.close();await b.close();console.log(path)})()
