import {Component} from '@angular/core';
import {RouterLink} from '@angular/router';
import {RequirementsDemo} from './requirements-demo';
import {ModelingDemo} from './modeling-demo';
import {CreditDemo} from './credit-demo';
import {FactoringDemo} from './factoring-demo';
import {RecipeDemo} from './recipe-demo';
import {AnomalyDemo} from './anomaly-demo';

@Component({
 selector:'showcase-page',
 standalone:true,
 imports:[RouterLink,RequirementsDemo,ModelingDemo,CreditDemo,FactoringDemo,RecipeDemo,AnomalyDemo],
 template:`
 <section aria-labelledby="showcase-title">
   <p>Portfolio professionnel · Banque et innovation</p>
   <h1 id="showcase-title">De l’expertise métier à la conception de solutions</h1>
   <p>25 ans d’expérience professionnelle et une démarche de conception assistée par IA.</p>
   <nav aria-label="Parcours professionnel"><a routerLink="/parcours">Mon parcours</a><a routerLink="/contact">Me contacter</a></nav>
 </section>
 <section aria-labelledby="demo-title">
   <h2 id="demo-title">Trois parcours de démonstration</h2>
   <p>Cas fictifs et pédagogiques. Les trois parcours sont des prototypes en développement, non qualifiés.</p>
   <div class="grid">
   @for (item of journeys; track item.id) {
     <article>
       <p class="status">Prototype non qualifié</p>
       <h3>{{item.title}}</h3>
       <p>{{item.description}}</p>
       <h4>Compétences illustrées</h4>
       <ul>@for (skill of item.skills; track skill) {<li>{{skill}}</li>}</ul>
     </article>
   }
   </div>
 </section>
 <requirements-demo/>
 <modeling-demo/>
 <recipe-demo/>
 <anomaly-demo/>
 <credit-demo/>
 <factoring-demo/>
 <section aria-labelledby="method-title">
   <h2 id="method-title">Une démarche structurée</h2>
   <p>Comprendre le besoin, formaliser les règles métier, concevoir, tester et documenter. L’IA assiste cette démarche sans se substituer à la validation humaine.</p>
   <p>Les exemples ne constituent ni une offre de financement ni une certification réglementaire.</p>
   <a routerLink="/contact">Échanger sur une mission</a>
 </section>`,
 styles:[`.status{color:var(--color-muted);font-size:.875rem}article{min-width:0}a{display:inline-flex;align-items:center;min-height:44px}`]
})
export class ShowcasePage {
 readonly journeys=[
 {id:'credit',title:'Crédit bancaire',description:'Comprendre un financement et ses hypothèses.',skills:['Règles de gestion','Simulation indicative','Échéancier']},
 {id:'factoring',title:'Affacturage',description:'Analyser le financement de créances fictives.',skills:['Éligibilité','Quotité de financement','Réserve']},
 {id:'analysis',title:'Business Analysis & IA',description:'Transformer un besoin fictif en livrables fonctionnels.',skills:['Exigences','BPMN et UML','Recette et anomalies']}
 ];
}
