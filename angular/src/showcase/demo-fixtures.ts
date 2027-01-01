// Public pedagogical examples only. No customer data or internal dependencies.
export const creditFixture = Object.freeze({
  capital: 200000, annualNominalRatePct: 3.5, months: 240,
  currency: 'EUR', fees: 0, insurance: 0,
  assumptions: 'Taux fixe, mensualités constantes, hors assurance et frais.'
});
export const factoringFixture = Object.freeze({
  invoices: Object.freeze([
    Object.freeze({id:'DEMO-001',amountCents:1000000,eligible:true,reason:'Créance éligible dans ce cas fictif'}),
    Object.freeze({id:'DEMO-002',amountCents:500000,eligible:true,reason:'Créance éligible dans ce cas fictif'}),
    Object.freeze({id:'DEMO-003',amountCents:200000,eligible:false,reason:'Créance contestée dans ce cas fictif'})
  ]),
  advancePct:90,
  assumptions:'Quotité de financement appliquée à l’assiette éligible. Solde non financé distinct de toute réserve contractuelle supplémentaire. Hors frais et intérêts.'
});
export const analysisFixture = Object.freeze({
  need: 'Empêcher le financement d’une facture contestée dans un parcours pédagogique.',
  requirements: Object.freeze([
    Object.freeze({id:'REQ-01',text:'Une facture contestée est exclue de l’assiette éligible.'}),
    Object.freeze({id:'REQ-02',text:'Le motif d’exclusion est visible dans le résultat.'})
  ]),
  tests: Object.freeze([
    Object.freeze({id:'TEST-01',requirementId:'REQ-01',input:'DEMO-003 contestée',expected:'Montant éligible : 0 EUR'}),
    Object.freeze({id:'TEST-02',requirementId:'REQ-02',input:'DEMO-003 contestée',expected:'Motif : créance contestée'})
  ]),
  anomaly: Object.freeze({id:'ANO-DEMO-01',testId:'TEST-01',observed:'Exemple fictif : montant inclus à tort',status:'Exemple pédagogique, non issu d’une exécution réelle'})
});
