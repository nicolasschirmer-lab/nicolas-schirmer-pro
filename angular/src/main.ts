import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,RouterOutlet,RouterLink,withHashLocation} from '@angular/router';
import {SiteHeader,SiteHero,SiteFooter} from './site-components';
import {FactoringPage,CreditPage} from './expertise-pages';
import {ExpertisePage,CasePage} from './professional-pages';
import {ContactPage} from './contact-page';
import {ApplicationsPage} from './applications-page';
import {AtlasPage} from './atlas-page';
import {CareerPage} from './career-page';
@Component({selector:'home-page',standalone:true,imports:[SiteHero,RouterLink],template:`<site-hero/><section><h2>Expertises bancaires</h2><nav aria-label="Expertises"><a routerLink="/affacturage-imx">Affacturage et IMX</a><a routerLink="/credit-bancaire">Crédit bancaire</a><a routerLink="/parcours">Parcours professionnel</a></nav></section>`})
class HomePage {}
@Component({selector:'app-root',standalone:true,imports:[SiteHeader,RouterOutlet,SiteFooter],template:`<site-header/><main id="contenu" tabindex="-1"><router-outlet/></main><site-footer/>`})
class AppComponent {}
bootstrapApplication(AppComponent,{providers:[provideRouter([{path:'',component:HomePage,title:'Nicolas Schirmer — Business Analyst'},{path:'affacturage-imx',component:FactoringPage,title:'Consultant affacturage IMX'},{path:'credit-bancaire',component:CreditPage,title:'Business Analyst crédit bancaire'},{path:'parcours',component:CareerPage,title:'Parcours professionnel'},{path:'expertises',component:ExpertisePage,title:'Expertises et méthodes'},{path:'cas',component:CasePage,title:'Études de cas'},{path:'contact',component:ContactPage,title:'Contact professionnel'},{path:'applications',component:ApplicationsPage,title:'Applications et laboratoire bancaire'},{path:'atlas',component:AtlasPage,title:'Atlas — Assistant professionnel'},{path:'**',redirectTo:''}],withHashLocation())]}).catch(console.error);
