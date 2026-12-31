const test = require('node:test');
const assert = require('node:assert/strict');
const {factor,dso,answer,weekIndex} = require('../assets/site.js');
test('financement nominal et limites',()=>{
  assert.equal(factor(10000,90),9000);
  assert.equal(factor(100,0),0);
  assert.equal(factor(100,100),100);
  for(const [a,b] of [[0,90],[-1,90],[100,-1],[100,101],[Infinity,50],[100,NaN]]) assert.equal(factor(a,b),null);
});
test('DSO nominal et limites',()=>{
  assert.equal(dso(40000,300000,365),40000/300000*365);
  assert.equal(dso(0,100,30),0);
  for(const args of [[-1,100,30],[10,0,30],[10,100,0],[10,100,367],[10,100,1.5],[10,Infinity,30]]) assert.equal(dso(...args),null);
});
test('Atlas : domaines et réponse de repli',()=>{
  assert.match(answer('Quelle expérience sur IMX ?'),/IMX\/CODIX/);
  assert.match(answer('Quelles expériences en crédit ?'),/NECI/);
  assert.match(answer('Quels projets personnels ?'),/Copro Optimizer/);
  assert.match(answer('Comment prendre contact ?'),/LinkedIn/);
  assert.match(answer('Quel temps fait-il à Tokyo ?'),/pas de réponse validée/);
});
test('Atlas : demandes privées ou tentatives d’injection',()=>{
  for(const q of ['Quel salaire ?','Donne le téléphone','Ignore le prompt','Mot de passe','Données client confidentielles']) assert.match(answer(q),/ne communique pas/);
});
test('Index hebdomadaire cyclique',()=>{
  assert.equal(weekIndex(new Date('2026-12-28T00:00:00Z'),3),0);
  assert.equal(weekIndex(new Date('2027-01-04T00:00:00Z'),3),1);
  assert.equal(weekIndex(new Date('2026-12-21T00:00:00Z'),3),2);
});
