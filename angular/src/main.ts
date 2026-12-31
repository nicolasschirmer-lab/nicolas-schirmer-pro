import {Component} from '@angular/core';
import {bootstrapApplication} from '@angular/platform-browser';
@Component({selector:'app-root',standalone:true,template:`<main><p>Consultant senior · Paris / Île-de-France</p><h1>Nicolas Schirmer — Business Analyst &amp; MOA bancaire</h1><p>Crédit immobilier, affacturage et administration fonctionnelle IMX / CODIX.</p><nav aria-label="Expertises"><a href="../affacturage-imx.html">Affacturage et IMX</a> · <a href="../credit-bancaire.html">Crédit bancaire</a></nav></main>`})
class AppComponent {}
bootstrapApplication(AppComponent).catch(console.error);
