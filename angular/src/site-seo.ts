import {Injectable,inject} from '@angular/core';
import {Meta} from '@angular/platform-browser';
import {TitleStrategy,RouterStateSnapshot} from '@angular/router';
@Injectable()
export class SiteSeo extends TitleStrategy {
 private readonly meta=inject(Meta);
 override updateTitle(snapshot:RouterStateSnapshot):void {
  const title=this.buildTitle(snapshot)??'Nicolas Schirmer — Business Analyst';
  let route=snapshot.root;while(route.firstChild)route=route.firstChild;
  const description=String(route.data['description']??'Consultant MOA bancaire.');
  this.title.setTitle(title);
  this.meta.updateTag({name:'description',content:description});
  this.meta.updateTag({property:'og:title',content:title});
  this.meta.updateTag({property:'og:description',content:description});
 }
 private readonly title=inject(Title);
}
import {Title} from '@angular/platform-browser';
