const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const D=__dirname;
const c=await b.newContext({viewport:{width:720,height:1280},recordVideo:{dir:D+'/out',size:{width:720,height:1280}}});
const p=await c.newPage();await p.goto('file://'+D+'/'+(process.argv[2]||'q1-negative-reinforcement.html')+'');
await p.waitForFunction(()=>window.DONE===true,null,{timeout:120000,polling:500});
const path=await p.video().path();await c.close();await b.close();console.log(path)})()
