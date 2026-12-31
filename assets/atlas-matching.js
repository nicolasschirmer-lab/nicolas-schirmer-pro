'use strict';
(function(root){
 const skills=[
 {id:'imx',label:'CODIX IMX',pattern:/\b(imx|codix)\b/,evidence:'Administration fonctionnelle, paramétrage et support IMX — LBPLF.'},
 {id:'factoring',label:'Affacturage',pattern:/\b(affacturage|factoring)\b/,evidence:'Missions Société Générale Factoring et LBPLF.'},
 {id:'credit',label:'Crédit bancaire',pattern:/\b(credit|ptz|neci|west credit)\b/,evidence:'Expériences crédit immobilier et professionnel.'},
 {id:'qa',label:'Recette fonctionnelle',pattern:/\b(recette|tests fonctionnels|uat)\b/,evidence:'Recette des évolutions et qualification fonctionnelle.'},
 {id:'ba',label:'Business Analyse / MOA',pattern:/\b(business analyst|business analysis|moa|amoa|user stories|specifications fonctionnelles)\b/,evidence:'Cadrage, ateliers et conception fonctionnelle.'},
 {id:'english',label:'Anglais',pattern:/\b(anglais|english)\b/,evidence:null}
 ];
 function analyzeMission(input){
  if(typeof input!=='string'||!input.trim()||input.length>6000)return {valid:false,items:[],matched:0,total:0};
  const q=input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const items=skills.filter(s=>s.pattern.test(q)).map(s=>({id:s.id,label:s.label,status:s.evidence?'documente':'a-confirmer',evidence:s.evidence}));
  return {valid:true,items,matched:items.filter(i=>i.status==='documente').length,total:items.length,limitations:'Repérage lexical partiel, sans interprétation des négations, des niveaux ou des exigences obligatoires. Aucun score global de compatibilité.'};
 }
 const api={analyzeMission};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.AtlasMatching=api;
})(typeof globalThis!=='undefined'?globalThis:this);
