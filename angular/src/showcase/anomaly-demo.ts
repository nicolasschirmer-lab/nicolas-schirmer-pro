import {Component,signal,computed} from '@angular/core';
import {analysisFixture} from './demo-fixtures';
type State='OPEN'|'ANALYSIS'|'FIXED'|'RETEST'|'CLOSED';
@Component({selector:'anomaly-demo',standalone:true,template:`
<section aria-labelledby="anomaly-title"><h2 id="anomaly-title">Suivi des anomalies</h2>
<p>Workflow pédagogique indépendant de la campagne réelle. Aucun correctif logiciel ni test réel n’est exécuté ici.</p>
<article><h3>{{fixture.anomaly.id}} — Facture contestée incluse à tort</h3>
<p>Criticité illustrative : majeure</p><p>Test : {{fixture.anomaly.testId}} · Exigence : {{requirementId}}</p>
<p>Observé : {{fixture.anomaly.observed}}</p><p>Attendu : exclusion de la créance.</p>
<p role="status">Statut simulé : {{labels[state()]}}</p>
@if(state()!=='CLOSED' && state()!=='RETEST'){<button type="button" (click)="advance()">{{nextLabel()}}</button>}
@if(state()==='RETEST'){<div class="actions"><button type="button" (click)="retest(true)">Simuler un retest conforme</button><button type="button" (click)="retest(false)">Simuler un retest en échec</button></div>}
<h4>Historique de la simulation</h4><ol>@for(entry of history();track $index){<li>{{entry}}</li>}</ol>
<button type="button" (click)="reset()">Réinitialiser</button>
</article></section>`,styles:[`.actions{display:flex;flex-wrap:wrap;gap:.5rem}`]})
export class AnomalyDemo{
 readonly fixture=analysisFixture;
 readonly requirementId=this.fixture.tests.find(t=>t.id===this.fixture.anomaly.testId)?.requirementId??'Non lié';
 readonly labels:Record<State,string>={OPEN:'Ouverte',ANALYSIS:'En analyse',FIXED:'Correction simulée',RETEST:'À requalifier',CLOSED:'Clôturée dans la simulation'};
 readonly state=signal<State>('OPEN');
 readonly history=signal<string[]>(['Anomalie fictive ouverte']);
 readonly nextLabel=computed(()=>({OPEN:'Analyser',ANALYSIS:'Simuler une correction',FIXED:'Préparer le retest',RETEST:'',CLOSED:''})[this.state()]);
 private move(state:State,message:string){this.state.set(state);this.history.update(h=>[...h,message]);}
 advance(){switch(this.state()){case 'OPEN':this.move('ANALYSIS','Analyse simulée');break;case 'ANALYSIS':this.move('FIXED','Correction simulée');break;case 'FIXED':this.move('RETEST','Retest demandé');break;}}
 retest(pass:boolean){if(this.state()!=='RETEST')return;this.move(pass?'CLOSED':'OPEN',pass?'Retest simulé conforme : clôture':'Retest simulé en échec : réouverture');}
 reset(){this.state.set('OPEN');this.history.set(['Anomalie fictive ouverte']);}
}
