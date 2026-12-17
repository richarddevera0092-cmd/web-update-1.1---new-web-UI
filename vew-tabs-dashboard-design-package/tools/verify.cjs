const {chromium}=require('playwright');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1237,height:1272},deviceScaleFactor:1});
 let errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)errors.push(r.status()+' '+r.url())});
 await page.goto('http://127.0.0.1:4173/');await page.evaluate(()=>document.fonts.ready);
 console.log('view heading',await page.locator('.dv-heading').boundingBox(),'metrics',await page.locator('.dv-metric-grid').boundingBox(),'charts',await page.locator('.dv-chart-grid').boundingBox(),'table',await page.locator('.dv-demo-table').boundingBox());
 await page.screenshot({path:'verification/overview-reference-size.png',fullPage:true});
 if(await page.locator('.dv-metric').count()!==8)throw Error('Missing cards');
 if(await page.getByRole('table').locator('tbody tr').count()!==3)throw Error('Missing table rows');
 await page.selectOption('#demo-term','Term 2'); if(await page.locator('#demo-term').inputValue()!=='Term 2')throw Error('Filter');
 await page.getByRole('button',{name:'Reset'}).click();if(await page.locator('#demo-term').inputValue()!=='Overall')throw Error('Reset');
 await page.getByRole('button',{name:'Download report'}).click(); console.log('Download callback:',await page.getByRole('status').innerText());
 await page.getByRole('button',{name:'Teacher view'}).click();console.log('Navigation callback:',await page.getByRole('status').innerText());
 await page.getByRole('button',{name:'Dismiss'}).click();
 for(const [w,h] of [[1920,1080],[1366,768],[768,1024],[390,844]]){
  await page.setViewportSize({width:w,height:h});await page.reload();await page.evaluate(()=>document.fonts.ready);
  const dim=await page.evaluate(()=>({width:document.documentElement.scrollWidth,viewport:innerWidth,height:document.documentElement.scrollHeight}));console.log(w,dim);
  if(dim.width>dim.viewport)throw Error('horizontal overflow '+w);
  await page.screenshot({path:'verification/overview-'+w+'.png',fullPage:true});
 }
 console.log('Errors:',errors);await browser.close();if(errors.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
