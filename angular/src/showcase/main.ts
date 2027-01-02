import {bootstrapApplication} from '@angular/platform-browser';
import {provideRouter,RouterLink} from '@angular/router';
import {Component} from '@angular/core';
import {ShowcasePage} from './showcase-page';
@Component({selector:'showcase-root',standalone:true,imports:[ShowcasePage],template:'<main><showcase-page/></main>'})
class ShowcaseRoot {}
bootstrapApplication(ShowcaseRoot,{providers:[provideRouter([])]}).catch(console.error);
