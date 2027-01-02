const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
 for(const width of [360,390,412,768,1024,1280,1440,1920]){
 const page=await browser.newPage({viewport:{width,height:900},serviceWorkers:'block'});
 try{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const url=new URL('portfolio/',process.env.SITE_BASE||'http://127.0.0.1:4173/');
 const violations=[];
 await page.route('**/*',async route=>{
 const req=route.request(),target=new URL(req.url());
 const allowed=target.origin===url.origin&&target.pathname.startsWith(url.pathname)&&['GET','HEAD'].includes(req.method())&&['document','script','stylesheet','image','font'].includes(req.resourceType());
 if(!allowed){violations.push(req.method()+' '+req.resourceType()+' '+target.origin+target.pathname);await route.abort();return;}
 await route.continue();
 });
 page.on('websocket',socket=>violations.push('WebSocket '+new URL(socket.url()).origin));
 const response=await page.goto(url.href);
 assert.equal(response.status(),200);
 await page.locator('showcase-page h1').waitFor();
 for(const tag of ['requirements-demo','modeling-demo','recipe-demo','anomaly-demo','credit-demo','factoring-demo'])await page.locator(tag).waitFor();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Horizontal page overflow');
 const req=page.locator('requirements-demo');
 await req.getByRole('checkbox').first().check();
 await req.getByRole('status').filter({hasText:'1 scénario'}).waitFor();
 await req.getByRole('button',{name:'Réinitialiser'}).click();
 await req.getByRole('status').filter({hasText:'0 scénario'}).waitFor();
 const model=page.locator('modeling-demo');
 await model.getByRole('button',{name:'Modèle UML'}).click();
 await model.getByRole('heading',{name:'Facture',exact:true}).waitFor();
 const recipe=page.locator('recipe-demo');
 await recipe.locator('select').first().selectOption('FAIL');
 await recipe.getByText('Conclusion pédagogique : Non recevable dans ce scénario').waitFor();
 const anomaly=page.locator('anomaly-demo');
 for(const name of ['Analyser','Simuler une correction','Préparer le retest','Simuler un retest en échec'])await anomaly.getByRole('button',{name,exact:true}).click();
 await anomaly.getByRole('status').filter({hasText:'Ouverte'}).waitFor();
 for(const tag of ['credit-demo','factoring-demo']){
 const section=page.locator(tag);await section.getByRole('button',{name:'Calculer',exact:true}).click();
 await section.getByRole('heading',{name:tag==='credit-demo'?/Mensualité indicative/:/Financement indicatif/}).waitFor();
 }
 assert.deepEqual(errors,[]);
 assert.deepEqual(violations,[],'Unexpected showcase network traffic');
 console.log('PASS showcase viewport '+width);
 }finally{await page.close();}
 }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
