const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{const browser=await chromium.launch({headless:true});try{
const page=await browser.newPage({viewport:{width:390,height:844}});
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const base='http://127.0.0.1:4173/';
for(const route of ['', 'parcours','expertises','cas','applications','atlas','contact','affacturage-imx','credit-bancaire']){
 await page.goto(base+(route?route+'/':''));await page.locator('main h1').waitFor();
 assert.equal(await page.locator('main h1').count(),1,route);
 console.log('PASS route '+(route||'home'));
}
await page.goto(base+'applications/');await page.locator('#factor-form').waitFor();
await page.locator('[name=invoice]').fill('20000');await page.locator('#factor-form button').click();
assert.match(await page.locator('#factor-result').innerText(),/18\s?000/);
await page.locator('[name=receivables]').fill('100');await page.locator('[name=sales]').fill('1000');await page.locator('[name=days]').fill('360');await page.locator('#dso-form button').click();
assert.match(await page.locator('#dso-result').innerText(),/36 jours/);
await page.goto(base+'atlas/');await page.locator('#chat-form input').fill('IMX');await page.locator('#chat-form button').click();assert.match(await page.locator('#chat-history').innerText(),/LBPLF|La Banque Postale/);
await page.locator('#mission-text').fill('IMX anglais');await page.locator('#mission-form button').click();assert.match(await page.locator('#mission-result').innerText(),/1 compétence\(s\) documentée\(s\) sur 2/);
assert.deepEqual(errors,[]);console.log('PASS calculators and Atlas');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
