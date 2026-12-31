const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require('playwright');
const routes=['','parcours','expertises','cas','applications','atlas','contact','affacturage-imx','credit-bancaire'];
const base='https://nicolasschirmer-lab.github.io/nicolas-schirmer-pro/';
(async()=>{const browser=await chromium.launch();try{
const page=await browser.newPage({javaScriptEnabled:false});const titles=new Set(),descriptions=new Set();
for(const route of routes){
const response=await page.goto('http://127.0.0.1:4173/'+(route?route+'/':''));
assert.equal(response.status(),200);
const title=await page.title();assert.ok(title.trim());assert.ok(!titles.has(title));titles.add(title);
const desc=await page.locator('meta[name=description]').getAttribute('content');assert.ok(desc.trim());assert.ok(!descriptions.has(desc));descriptions.add(desc);
const url=base+(route?route+'/':'');
assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),url);
assert.equal(await page.locator('meta[property="og:url"]').getAttribute('content'),url);
assert.equal(await page.locator('meta[property="og:title"]').getAttribute('content'),title);
assert.equal(await page.locator('meta[name="twitter:description"]').getAttribute('content'),desc);
assert.match(await page.locator('meta[name=robots]').getAttribute('content'),/noindex/);
console.log('PASS SEO preview',route||'home');
}
assert.ok(fs.statSync('dist/site/browser/assets/blue-note-for-atlas.mp3').size>0);
console.log('PASS audio asset');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exitCode=1});
