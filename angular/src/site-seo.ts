import {Injectable,inject} from '@angular/core';
import {SITE_BRAND} from './site-brand';
import {DOCUMENT} from '@angular/common';
import {Meta,Title} from '@angular/platform-browser';
import {TitleStrategy,RouterStateSnapshot} from '@angular/router';
const PUBLIC_BASE='https://nicolasschirmer-lab.github.io/ms-banking-consulting/';
@Injectable()
export class SiteSeo extends TitleStrategy {
 private readonly meta=inject(Meta);
 private readonly title=inject(Title);
 private readonly doc=inject(DOCUMENT);
 override updateTitle(snapshot:RouterStateSnapshot):void {
  const page=this.buildTitle(snapshot)??'Business Analyst crédit et affacturage';
  const title=page.includes(SITE_BRAND)?page:page+' | '+SITE_BRAND;
  let route=snapshot.root;while(route.firstChild)route=route.firstChild;
  const description=String(route.data['description']??'Consultant MOA bancaire.');
  const path=route.routeConfig?.path??'';
  const url=PUBLIC_BASE+(path?path+'/':'');
  this.title.setTitle(title);
  this.meta.updateTag({name:'description',content:description});
  for(const [property,content] of Object.entries({'og:title':title,'og:description':description,'og:url':url,'og:type':'website','og:locale':'fr_FR','og:site_name':SITE_BRAND}))this.meta.updateTag({property,content});
  for(const [name,content] of Object.entries({'twitter:card':'summary','twitter:title':title,'twitter:description':description}))this.meta.updateTag({name,content});
  let canonical=this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if(!canonical){canonical=this.doc.createElement('link');canonical.rel='canonical';this.doc.head.appendChild(canonical);}
  canonical.href=url;
 }
}
