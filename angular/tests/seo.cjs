const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const brand='MS Banking Consulting';
const routes=['','parcours','expertises','cas','applications','atlas','contact','affacturage-imx','credit-bancaire'];
const base='https://nicolasschirmer-lab.github.io/ms-banking-consulting/';
const preview=process.env.SITE_BASE||'http://127.0.0.1:4173/';
(async()=>{const browser=await chromium.launch();try{
const page=await browser.newPage({javaScriptEnabled:false});const titles=new Set(),descriptions=new Set();
for(const route of routes){
const response=await page.goto(preview+(route?route+'/':''));
assert.equal(response.status(),200);
const title=await page.title();assert.ok(title.trim());assert.ok(!titles.has(title));titles.add(title);assert.ok(title.includes(brand),'Missing brand in title: '+route);
assert.equal(await page.locator('meta[property="og:site_name"]').getAttribute('content'),brand);
assert.equal(await page.locator('site-header .brand').innerText(),brand);
assert.ok((await page.locator('site-footer').innerText()).includes(brand));
if(!route){assert.equal(await page.locator('main h1').innerText(),brand);assert.ok((await page.locator('main').innerText()).includes('Nicolas Schirmer'));assert.ok((await page.locator('main').innerText()).includes('Conseil bancaire & transformation digitale'));}
if(!route||route==='parcours')assert.ok((await page.locator('main').innerText()).includes('25+ ans'));
const desc=await page.locator('meta[name=description]').getAttribute('content');if(!route)assert.ok(desc.includes('plus de 25 ans'));assert.ok(desc.trim());assert.ok(!descriptions.has(desc));descriptions.add(desc);
const url=base+(route?route+'/':'');
assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),url);
assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),url);
assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'),title);
assert.equal(await page.locator('meta[name="twitter:description"]').getAttribute('content'),desc);
assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
console.log('PASS SEO preview',route||'home');
}
for(const route of routes.filter(Boolean)){
 const alias=fs.readFileSync('dist/site/browser/'+route+'.html','utf8');
 assert.ok(alias.includes('href="'+base+route+'/"'),'Legacy canonical '+route);
 assert.ok(alias.includes('content="0;url=./'+route+'/"'),'Legacy meta refresh '+route);
 assert.ok(alias.includes('<a href="./'+route+'/"'),'Legacy fallback link '+route);
}
console.log('PASS legacy canonicals and fallback links');
const sitemap=fs.readFileSync('dist/site/browser/sitemap.xml','utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]),routes.map(route=>base+(route?route+'/':'')));
const robots=fs.readFileSync('dist/site/browser/robots.txt','utf8');
assert.match(robots,/User-agent: \*/);
assert.match(robots,/Allow: \//);
console.log('PASS sitemap and preview robots');
assert.ok(fs.statSync('dist/site/browser/assets/blue-note-for-atlas.mp3').size>0);
console.log('PASS audio asset');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
