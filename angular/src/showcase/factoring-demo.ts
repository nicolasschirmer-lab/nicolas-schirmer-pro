import {Component,signal,computed} from '@angular/core';
import {factoringFixture} from './demo-fixtures';
export function calculateAdvance(basisCents:number,rate:number){
 if(!Number.isSafeInteger(basisCents)||basisCents<0||!Number.isFinite(rate)||rate<0||rate>100)return null;
 const advance=Math.round(basisCents*rate/100);
 return {advance,unfunded:basisCents-advance};
}
@Component({selector:'factoring-demo',standalone:true,template:`
<section aria-labelledby="factoring-title">
<h2 id="factoring-title">Simulation de financement en affacturage</h2>
<p>{{fixture.assumptions}}</p>
<div class="table-wrap" tabindex="0" role="region" aria-label="Créances fictives"><table><thead><tr><th scope="col">Facture</th><th scope="col">Montant</th><th scope="col">Décision</th></tr></thead><tbody>
@for(invoice of fixture.invoices;track invoice.id){<tr><td>{{invoice.id}}</td><td>{{money(invoice.amountCents)}}</td><td>{{invoice.reason}}</td></tr>}
</tbody></table></div>
<form (submit)="calculate($event,rate.valueAsNumber)" (input)="result.set(null);error.set('')">
<label>Quotité de financement (%)<input #rate type="number" min="0" max="100" step="0.01" [value]="fixture.advancePct" required></label>
<button type="submit">Calculer</button>
<button type="button" (click)="rate.valueAsNumber=fixture.advancePct;reset()">Réinitialiser</button>
</form>
<p role="status">{{error()}}</p>
<article aria-live="polite"><p>Portefeuille : {{money(total)}}</p><p>Assiette éligible : {{money(eligible)}}</p><p>Créances exclues : {{money(total-eligible)}}</p>
@if(result();as value){<h3>Financement indicatif : {{money(value.advance)}}</h3><p>Solde éligible non financé : {{money(value.unfunded)}}</p>}
</article>
<p>Cas fictif, non contractuel. Les décisions d’éligibilité sont prédéfinies ; aucun moteur bancaire réel n’est interrogé.</p>
</section>`,styles:[`.table-wrap{overflow-x:auto;max-width:100%}form{margin-block:1rem}`]})
export class FactoringDemo{
 readonly fixture=factoringFixture;
 readonly total=this.fixture.invoices.reduce((s,i)=>s+i.amountCents,0);
 readonly eligible=this.fixture.invoices.filter(i=>i.eligible).reduce((s,i)=>s+i.amountCents,0);
 readonly result=signal<ReturnType<typeof calculateAdvance>>(null);
 readonly error=signal('');
 calculate(event:Event,rate:number){event.preventDefault();const result=calculateAdvance(this.eligible,rate);this.result.set(result);this.error.set(result?'':'Quotité invalide.');}
 reset(){this.result.set(null);this.error.set('');}
 money(cents:number){return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(cents/100);}
}
