const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(let i=1;i<=10;i++){const p=await b.newPage({viewport:{width:720,height:1280}});await p.goto('file://'+__dirname+'/prev_v'+i+'.html?z=1');await p.screenshot({path:'/tmp/prev_v'+i+'.png',clip:{x:0,y:0,width:720,height:560}});await p.close()}
await b.close()})()
