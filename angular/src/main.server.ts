import {bootstrapApplication,BootstrapContext} from '@angular/platform-browser';
import {provideServerRendering,withRoutes,RenderMode} from '@angular/ssr';
import {mergeApplicationConfig} from '@angular/core';
import {AppComponent,appConfig} from './app';
export default (context:BootstrapContext)=>bootstrapApplication(AppComponent,mergeApplicationConfig(appConfig,{providers:[provideServerRendering(withRoutes([{path:'**',renderMode:RenderMode.Prerender}]))]}),context);
