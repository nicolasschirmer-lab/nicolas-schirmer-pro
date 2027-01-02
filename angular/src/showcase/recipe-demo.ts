import {Component,signal,computed} from '@angular/core';
import {analysisFixture} from './demo-fixtures';
type Verdict='NOT_RUN'|'PASS'|'FAIL'|'BLOCKED';
@Component({selector:'recipe-demo',standalone:true,template:`
<section aria-labelledby="recipe-title">
<h2 id="recipe-title">Campagne de recette fonctionnelle</h2>
<p>Simulation manuelle sur un cas fictif. Les verdicts saisis ne constituent pas une qualification réelle de l’application.</p>
<p role="status">{{counts().PASS}} conformes · {{counts().FAIL}} non conformes · {{counts().BLOCKED}} bloqués · {{counts().NOT_RUN}} non exécutés</p>
<div class="grid">
@for(test of fixture.tests;track test.id){
<article><h3>{{test.id}} — {{test.requirementId}}</h3><p>Entrée : {{test.input}}</p><p>Attendu : {{test.expected}}</p>
<label [attr.for]="'verdict-'+test.id">Verdict simulé</label>
<select [id]="'verdict-'+test.id" #choice [value]="verdicts()[test.id] || 'NOT_RUN'" (change)="setVerdict(test.id,choice.value)">
<option value="NOT_RUN">Non exécuté</option><option value="PASS">Conforme</option><option value="FAIL">Non conforme</option><option value="BLOCKED">Bloqué</option></select>
</article>}
</div>
<p>Conclusion pédagogique : {{conclusion()}}</p>
<button type="button" (click)="reset()">Réinitialiser la campagne</button>
</section>`})
export class RecipeDemo{
 readonly fixture=analysisFixture;
 readonly verdicts=signal<Partial<Record<string,Verdict>>>({});
 readonly counts=computed(()=>{const c:Record<Verdict,number>={NOT_RUN:0,PASS:0,FAIL:0,BLOCKED:0};for(const t of this.fixture.tests)c[this.verdicts()[t.id]??'NOT_RUN']++;return c;});
 readonly conclusion=computed(()=>{const c=this.counts();return c.FAIL||c.BLOCKED?'Non recevable dans ce scénario':c.NOT_RUN?'Campagne incomplète':'Tous les verdicts simulés sont conformes — aucune qualification réelle';});
 setVerdict(id:string,value:string){if(!this.fixture.tests.some(t=>t.id===id)||!['NOT_RUN','PASS','FAIL','BLOCKED'].includes(value))return;this.verdicts.update(v=>({...v,[id]:value as Verdict}));}
 reset(){this.verdicts.set({});}
}
