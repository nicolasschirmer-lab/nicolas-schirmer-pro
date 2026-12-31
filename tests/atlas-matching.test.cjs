const {test}=require('node:test');
const assert=require('node:assert/strict');
const {analyzeMission}=require('../assets/atlas-matching.js');
test('recognizes documented skills and flags English',()=>{const r=analyzeMission('MOA crédit IMX anglais');assert.equal(r.matched,3);assert.equal(r.total,4);assert.equal(r.items.find(x=>x.id==='english').status,'a-confirmer');});
test('unknown scope is not a match',()=>{const r=analyzeMission('Python Kubernetes');assert.equal(r.total,0);assert.equal(r.matched,0);});
test('invalid input rejected',()=>{for(const q of [null,'',' '.repeat(3),'a'.repeat(6001)])assert.equal(analyzeMission(q).valid,false);});
test('no invented global score',()=>{assert.equal(Object.hasOwn(analyzeMission('IMX'),'score'),false);});
