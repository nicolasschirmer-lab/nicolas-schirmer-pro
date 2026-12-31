import {SiteSeo} from './site-seo';
import {TitleStrategy} from '@angular/router';
import {siteRoutes} from './site-routes';
import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,RouterOutlet,RouterLink,withHashLocation} from '@angular/router';
import {SiteHeader,SiteHero,SiteFooter} from './site-components';
@Component({selector:'home-page',standalone:true,imports:[SiteHero,RouterLink],template:`<site-hero/><section><h2>Expertises bancaires</h2><nav aria-label="Expertises"><a routerLink="/affacturage-imx">Affacturage et IMX</a><a routerLink="/credit-bancaire">Crédit bancaire</a><a routerLink="/parcours">Parcours professionnel</a></nav></section>`})
class HomePage {}
@Component({selector:'app-root',standalone:true,imports:[SiteHeader,RouterOutlet,SiteFooter],template:`<site-header/><main id="contenu" tabindex="-1"><router-outlet/></main><site-footer/>`})
class AppComponent {}
bootstrapApplication(AppComponent,{providers:[{provide:TitleStrategy,useClass:SiteSeo},provideRouter(siteRoutes(HomePage),withHashLocation())]}).catch(console.error);
