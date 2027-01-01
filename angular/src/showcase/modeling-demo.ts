import {Component, signal} from '@angular/core';
@Component({
 selector:'modeling-demo',standalone:true,
 template:`
 <section aria-labelledby="model-title">
 <h2 id="model-title">Modélisation fonctionnelle</h2>
 <p>Exemple fictif de contrôle d’éligibilité. Schémas pédagogiques inspirés de BPMN et UML, non certifiés conformes à leurs métamodèles.</p>
 <div role="group" aria-label="Type de modèle">
 <button type="button" [attr.aria-pressed]="view()==='process'" (click)="view.set('process')">Processus BPMN</button>
 <button type="button" [attr.aria-pressed]="view()==='domain'" (click)="view.set('domain')">Modèle UML</button>
 </div>
 @if(view()==='process'){
 <article><h3>Contrôler une facture</h3>
 <ol><li>Réceptionner la facture</li><li>Contrôler son statut</li><li>Décider : facture contestée ?<ul><li>Oui : exclure et afficher le motif (REQ-01, REQ-02).</li><li>Non : poursuivre les autres contrôles d’éligibilité.</li></ul></li><li>Restituer le résultat du contrôle</li></ol>
 <p>Le seul statut non contesté ne suffit pas à établir l’éligibilité.</p></article>
 } @else {
 <div class="grid"><article><h3>Facture</h3><p>identifiant · montant · statut</p></article><article><h3>Décision d’éligibilité</h3><p>résultat · motif · référence de règle</p></article><article><h3>Exigence</h3><p>identifiant · description</p></article></div>
 <p>Une facture peut recevoir plusieurs décisions successives ; chaque décision concerne une facture et référence une ou plusieurs exigences.</p>
 }
 </section>`,
 styles:[`[role=group]{display:flex;flex-wrap:wrap;gap:.5rem;margin-block:1rem}button[aria-pressed=false]{background:var(--color-surface);color:var(--color-accent)}`]
})
export class ModelingDemo {readonly view=signal<'process'|'domain'>('process');}
