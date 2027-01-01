import {Component, signal, computed} from '@angular/core';
import {analysisFixture} from './demo-fixtures';

@Component({
 selector:'requirements-demo',
 standalone:true,
 template:`
 <section aria-labelledby="requirements-title">
 <h2 id="requirements-title">Du besoin à l’exigence</h2>
 <p>Cas pédagogique prédéfini. Aucun appel à une IA externe, aucune donnée enregistrée.</p>
 <article><h3>Expression du besoin</h3><p>{{fixture.need}}</p></article>
 <fieldset><legend>Sélectionner les exigences à couvrir</legend>
 @for (req of fixture.requirements; track req.id) {
 <label class="choice"><input type="checkbox" [checked]="selected().includes(req.id)" (change)="toggle(req.id)"><span>{{req.id}} — {{req.text}}</span></label>
 }
 </fieldset>
 <button type="button" (click)="reset()">Réinitialiser</button>
 <p role="status">{{coveredTests().length}} scénario(s) associé(s) sur {{fixture.tests.length}}. Il s’agit de couverture documentaire, pas de tests exécutés.</p>
 <div class="grid">
 @for (test of coveredTests(); track test.id) {
 <article><h3>{{test.id}} · {{test.requirementId}}</h3><p>Entrée : {{test.input}}</p><p>Attendu : {{test.expected}}</p><p>Statut : non exécuté</p></article>
 } @empty {<p>Aucune exigence sélectionnée.</p>}
 </div>
 </section>`,
 styles:[`fieldset{border:1px solid var(--color-border);border-radius:var(--radius);margin-block:1rem;padding:1rem;min-width:0}.choice{display:flex;align-items:center;gap:.75rem;min-height:44px}.choice input{width:1.25rem;min-height:1.25rem;flex:none}.choice input:focus-visible{outline:3px solid var(--color-accent)}`]
})
export class RequirementsDemo {
 readonly fixture=analysisFixture;
 readonly selected=signal<string[]>([]);
 readonly coveredTests=computed(()=>this.fixture.tests.filter(t=>this.selected().includes(t.requirementId)));
 toggle(id:string):void {
  if(!this.fixture.requirements.some(r=>r.id===id))return;
  this.selected.update(ids=>ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]);
 }
 reset():void {this.selected.set([]);}
}
