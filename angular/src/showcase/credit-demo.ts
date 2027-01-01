import {Component, signal} from '@angular/core';
import {creditFixture} from './demo-fixtures';
export function simulateCredit(capital:number,rate:number,months:number){
 if(!Number.isFinite(capital)||capital<1000||capital>10000000||!Number.isFinite(rate)||rate<0||rate>20||!Number.isInteger(months)||months<1||months>360)return null;
 const r=rate/1200;
 const payment=r===0?capital/months:capital*r/(-Math.expm1(-months*Math.log1p(r)));
 let balance=capital;
 const schedule=Array.from({length:months},(_,i)=>{
 const interest=balance*r;
 const principal=i===months-1?balance:Math.min(balance,payment-interest);
 balance=Math.max(0,balance-principal);
 return {month:i+1,payment:principal+interest,interest,principal,balance};
 });
 const totalInterest=schedule.reduce((sum,row)=>sum+row.interest,0);
 return {payment,totalInterest,total:capital+totalInterest,schedule};
}
@Component({selector:'credit-demo',standalone:true,template:`
<section aria-labelledby="credit-demo-title">
<h2 id="credit-demo-title">Simulateur de crédit à taux fixe</h2>
<p>{{fixture.assumptions}} Simulation pédagogique, non contractuelle. Aucun calcul de TAEG.</p>
<form (submit)="calculate($event,capital.valueAsNumber,rate.valueAsNumber,months.valueAsNumber)" (input)="result.set(null);error.set('')">
<label>Capital (€)<input #capital type="number" min="1000" max="10000000" step="0.01" [value]="fixture.capital" required></label>
<label>Taux nominal annuel (%)<input #rate type="number" min="0" max="20" step="0.01" [value]="fixture.annualNominalRatePct" required></label>
<label>Durée (mois)<input #months type="number" min="1" max="360" step="1" [value]="fixture.months" required></label>
<button type="submit">Calculer</button>
<button type="button" (click)="capital.valueAsNumber=fixture.capital;rate.valueAsNumber=fixture.annualNominalRatePct;months.valueAsNumber=fixture.months;reset()">Réinitialiser</button>
</form>
<p role="status">{{error()}}</p>
@if(result();as simulation){
<article aria-live="polite"><h3>Mensualité indicative : {{money(simulation.payment)}}</h3><p>Intérêts : {{money(simulation.totalInterest)}} · Total : {{money(simulation.total)}}</p>
<h4>Premières échéances</h4>
<div class="table-wrap" tabindex="0" role="region" aria-label="Échéancier indicatif"><table><thead><tr><th scope="col">Mois</th><th scope="col">Capital</th><th scope="col">Intérêts</th><th scope="col">Restant dû</th></tr></thead><tbody>
@for(row of simulation.schedule.slice(0,12);track row.month){<tr><td>{{row.month}}</td><td>{{money(row.principal)}}</td><td>{{money(row.interest)}}</td><td>{{money(row.balance)}}</td></tr>}
</tbody></table></div><p>Calcul théorique sans arrondi intermédiaire ; affichage arrondi au centime.</p></article>
}
</section>`,styles:[`.table-wrap{overflow-x:auto;max-width:100%}form{margin-bottom:1rem}`]})
export class CreditDemo {
 readonly fixture=creditFixture;
 readonly result=signal<ReturnType<typeof simulateCredit>>(null);
 readonly error=signal('');
 calculate(event:Event,capital:number,rate:number,months:number){event.preventDefault();const result=simulateCredit(capital,rate,months);this.result.set(result);this.error.set(result?'':'Vérifiez les paramètres de simulation.');}
 reset(){this.result.set(null);this.error.set('');}
 money(value:number){return new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(value);}
}
