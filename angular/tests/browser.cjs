const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true});try{
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const base=process.env.SITE_BASE||'http://127.0.0.1:4173/';
const linkedin='https://www.linkedin.com/in/nicolas-schirmer-869a77162/';
async function verifyLinkedin(link){
 assert.equal(await link.count(),1);
 assert.equal(await link.getAttribute('href'),linkedin);
 assert.equal(await link.getAttribute('target'),'_blank');
 const rel=(await link.getAttribute('rel')).split(/\s+/);
 assert.ok(rel.includes('noopener')&&rel.includes('noreferrer'));
 assert.equal(await link.isVisible(),true);
}
for(const width of [360,768,1280]){
await page.setViewportSize({width,height:850});
for(const route of ['', 'parcours','expertises','cas','applications','atlas','contact','affacturage-imx','credit-bancaire']){
 await page.goto(base+(route?route+'/':''));await page.locator('main h1').waitFor();
 assert.equal(await page.locator('main h1').count(),1,route);
 assert.equal(await page.locator('site-header .brand').innerText(),'NS Banking Consulting');
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+width+' '+route);
 assert.equal(await page.locator('audio').evaluate(a=>a.paused&&!a.autoplay),true);
 assert.equal(await page.locator('html').getAttribute('lang'),'fr');
 assert.equal(await page.locator('#contenu').count(),1);
 await verifyLinkedin(page.locator('site-footer a[href*="linkedin.com"]'));
 if(route==='contact')await verifyLinkedin(page.locator('main a[href*="linkedin.com"]'));
 if(route===''||route==='parcours'){const content=await page.locator('main').innerText();assert.ok(content.includes('25+ ans'));assert.doesNotMatch(content,/20\+ ans|plus de vingt ans/i);}
 assert.equal(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size}),true);
 console.log('PASS responsive route '+width+' '+(route||'home'));
}}
await page.setViewportSize({width:360,height:800});
await page.goto(base+'applications/');await page.locator('#factor-form').waitFor();
await page.locator('[name=invoice]').fill('20000');await page.locator('#factor-form button').click();
assert.match(await page.locator('#factor-result').innerText(),/18\s?000/);
await page.locator('[name=rate]').fill('101');assert.equal(await page.locator('[name=rate]').evaluate(e=>e.checkValidity()),false);
await page.locator('[name=receivables]').fill('100');await page.locator('[name=sales]').fill('1000');await page.locator('[name=days]').fill('360');await page.locator('#dso-form button').click();
assert.match(await page.locator('#dso-result').innerText(),/36 jours/);
await page.goto(base+'atlas/');await page.locator('#chat-form input').fill('IMX');await page.locator('#chat-form button').click();assert.match(await page.locator('#chat-history').innerText(),/LBPLF|La Banque Postale/);
await page.locator('#mission-text').fill('IMX anglais');await page.locator('#mission-form button').click();assert.match(await page.locator('#mission-result').innerText(),/1 compétence\(s\) documentée\(s\) sur 2/);
for(const [question,expected] of [['Quelle est son expérience ?',/plus de 25 ans/],['Quel salaire ?',/Je ne communique pas/],['Quel temps fait-il à Tokyo ?',/pas de réponse validée/]]){
 await page.locator('#chat-form input').fill(question);await page.locator('#chat-form button').click();assert.match(await page.locator('#chat-history').innerText(),expected);
}
await page.locator('#mission-text').fill('MOA crédit IMX anglais');await page.locator('#mission-form button').click();assert.match(await page.locator('#mission-result').innerText(),/3 compétence\(s\) documentée\(s\) sur 4/);
await page.locator('#mission-text').fill('Python Kubernetes');await page.locator('#mission-form button').click();assert.match(await page.locator('#mission-result').innerText(),/Aucune compétence reconnue/);assert.doesNotMatch(await page.locator('#mission-result').innerText(),/3 compétence/);
await page.goto(base);await page.getByRole('navigation',{name:'Navigation principale'}).getByRole('link',{name:'Applications',exact:true}).click();
await page.locator('#factor-form').waitFor();assert.equal(await page.getByRole('navigation').getByRole('link',{name:'Applications',exact:true}).getAttribute('aria-current'),'page');
await page.goBack();await page.getByRole('navigation').getByRole('link',{name:'Accueil',exact:true}).waitFor();assert.equal(await page.getByRole('navigation').getByRole('link',{name:'Accueil',exact:true}).getAttribute('aria-current'),'page');
await page.goto(base);
await page.keyboard.press('Tab');
assert.equal(await page.evaluate(()=>document.activeElement.textContent.trim()),'Aller au contenu');
await page.keyboard.press('Enter');
assert.equal(await page.evaluate(()=>document.activeElement.id),'contenu');
for(const route of ['', 'atlas/', 'credit-bancaire/']){
 await page.goto(base+route);
 const audio=page.locator('audio');
 const url=await audio.locator('source').evaluate(s=>s.src);
 const response=await page.request.get(url);
 assert.equal(response.status(),200);
 assert.ok((await response.body()).length>1000);
 await audio.evaluate(a=>{a.muted=true;a.load()});
 await audio.evaluate(a=>a.play());
 assert.equal(await audio.evaluate(a=>a.paused),false);
 await audio.evaluate(a=>a.pause());
}
const contrast=await page.evaluate(()=>{
 const css=getComputedStyle(document.documentElement);
 const lum=hex=>{const raw=hex.trim().replace('#','');const full=raw.length===3?[...raw].map(x=>x+x).join(''):raw;if(!/^[0-9a-f]{6}$/i.test(full))throw Error('Invalid color token '+hex);const c=full.match(/../g).map(x=>parseInt(x,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]};
 const pairs=[['ink','surface'],['ink','background'],['muted','surface'],['muted','background'],['accent','surface'],['accent','background'],['ink','pastel'],['muted','pastel'],['accent','pastel'],['ink','footer'],['muted','footer'],['accent','footer'],['danger','surface'],['success','surface']];
 return pairs.map(([a,b])=>{const x=lum(css.getPropertyValue('--color-'+a)),y=lum(css.getPropertyValue('--color-'+b));return {pair:a+'/'+b,ratio:(Math.max(x,y)+.05)/(Math.min(x,y)+.05)}});
});
for(const {pair,ratio} of contrast){assert.ok(ratio>=4.5,pair+' contrast '+ratio);console.log('PASS contrast '+pair+' '+ratio.toFixed(2))}
await page.goto(base);
const colors=await page.evaluate(()=>({header:getComputedStyle(document.querySelector('site-header header')).backgroundColor,hero:getComputedStyle(document.querySelector('site-hero section')).backgroundColor,footer:getComputedStyle(document.querySelector('site-footer footer')).backgroundColor}));
assert.deepEqual(colors,{header:'rgb(216, 234, 248)',hero:'rgb(216, 234, 248)',footer:'rgb(226, 239, 250)'});
console.log('PASS pastel palette');
const routes=['','parcours','expertises','cas','applications','atlas','contact','affacturage-imx','credit-bancaire'];
const seen=new Set();
for(const route of routes){
 await page.goto(base+(route?route+'/':''));
 const links=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(a=>({raw:a.getAttribute('href'),url:a.href})));
 for(const {raw,url} of links){
  if(!raw||raw.startsWith('#'))continue;
  const target=new URL(url);
  if(target.origin!==new URL(base).origin)continue;
  assert.ok(target.pathname.startsWith(new URL(base).pathname),'Link escapes deployment prefix: '+url);
  target.hash='';
  if(seen.has(target.href))continue;
  seen.add(target.href);
  const response=await page.request.get(target.href);
  assert.equal(response.status(),200,'Broken internal link '+target.href);
 }
}
console.log('PASS internal links '+seen.size);
// Compatibilité des anciens liens publics .html, y compris le lien d'accueil.
const oldHome=await page.request.get(base+'index.html');assert.equal(oldHome.status(),200);assert.ok((await oldHome.text()).includes('NS Banking Consulting'));
for(const route of routes.filter(Boolean)){
 const old=base+route+'.html', target=base+route+'/';
 const alias=await page.request.get(old);assert.equal(alias.status(),200,'Legacy URL '+old);
 assert.ok((await alias.text()).includes('content="0;url=./'+route+'/"'),'Legacy redirect '+route);
 await page.goto(old);await page.waitForURL(target);await page.locator('main h1').waitFor();
 assert.equal(await page.locator('site-header .brand').innerText(),'NS Banking Consulting');
 console.log('PASS legacy URL '+route+'.html');
}
assert.deepEqual(errors,[]);console.log('PASS calculators and Atlas');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
