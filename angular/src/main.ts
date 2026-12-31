import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
import {SiteHeader,SiteHero,SiteFooter} from './site-components';
@Component({selector:'app-root',standalone:true,imports:[SiteHeader,SiteHero,SiteFooter],template:`<site-header/><main id="contenu" tabindex="-1"><site-hero/><section><h2>Expertises bancaires</h2><nav aria-label="Expertises"><a href="../affacturage-imx.html">Affacturage et IMX</a><a href="../credit-bancaire.html">Crédit bancaire</a></nav></section></main><site-footer/>`})
class AppComponent {}
bootstrapApplication(AppComponent).catch(console.error);
