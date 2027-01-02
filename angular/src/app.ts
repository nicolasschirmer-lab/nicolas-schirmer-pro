import {SiteSeo} from './site-seo';
import {EXPERIENCE_SHORT,EXPERIENCE_LONG} from './site-brand';
import {TitleStrategy} from '@angular/router';
import {siteRoutes} from './site-routes';
import {Component} from '@angular/core';
import {provideRouter,RouterOutlet,RouterLink} from '@angular/router';
import {SiteHeader,SiteHero,SiteFooter} from './site-components';
@Component({selector:'home-page',standalone:true,imports:[SiteHero,RouterLink],template:`<site-hero/><section aria-labelledby="profile-title"><h2 id="profile-title">Profil en bref</h2><article><strong>{{experience}} d’expérience bancaire et financière</strong><p>MOA · Produit · Qualité — Certification PSPO I — Paris et Île-de-France.</p></article></section><section><h2>Expertises bancaires</h2><div class="grid">@for (item of expertise; track item.url){<a class="card" [routerLink]="item.url"><h3>{{item.title}}</h3><p>{{item.description}}</p></a>}</div></section><section><h2>Parcours et projets</h2><div class="grid">@for (item of projects; track item.url){<a class="card" [routerLink]="item.url"><h3>{{item.title}}</h3><p>{{item.description}}</p></a>}</div></section>`})
class HomePage {
readonly experience=EXPERIENCE_SHORT;
readonly expertise=[
{url:'/affacturage-imx',title:'Affacturage & IMX/CODIX',description:'Administration fonctionnelle, paramétrage, reverse factoring, tarification et recette.'},
{url:'/credit-bancaire',title:'Crédit immobilier & MOA bancaire',description:'West Crédit, NECI, parcours emprunteur, règles de gestion et tests.'}];
readonly projects=[
{url:'/parcours',title:'Parcours',description:`${EXPERIENCE_LONG.charAt(0).toUpperCase()+EXPERIENCE_LONG.slice(1)} d’expérience bancaire.`},
{url:'/expertises',title:'Expertises & convictions',description:'Domaines métiers, méthodes de travail et philosophie.'},
{url:'/cas',title:'Études de cas',description:'Cas d’école anonymisés et démarche d’analyse.'},
{url:'/applications',title:'Applications & laboratoire',description:'BA Banking Assistant, Copro Optimizer et démonstrations.'},
{url:'/atlas',title:'Échanger avec Atlas',description:'Questions fréquentes sur le parcours professionnel.'}];
}
@Component({selector:'app-root',standalone:true,imports:[SiteHeader,RouterOutlet,SiteFooter],template:`<site-header/><main id="contenu" tabindex="-1"><router-outlet/></main><site-footer/>`})
export class AppComponent {}

export const appConfig={providers:[{provide:TitleStrategy,useClass:SiteSeo},provideRouter(siteRoutes(HomePage))]};
