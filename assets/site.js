'use strict';
(function(){
  const pages = new Set(['index.html','parcours.html','expertises.html','cas.html','applications.html','atlas.html','contact.html','affacturage-imx.html','credit-bancaire.html']);
  const norm = s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const positiveMod=(n,m)=>((n%m)+m)%m;
  const weekIndex=(now,count)=>positiveMod(Math.floor((Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate())-Date.UTC(2026,11,28))/604800000),count);
  const factor=(invoice,rate)=>Number.isFinite(invoice)&&Number.isFinite(rate)&&invoice>0&&rate>=0&&rate<=100&&Number.isFinite(invoice*rate/100)?invoice*rate/100:null;
  const dso=(receivables,sales,days)=>[receivables,sales,days].every(Number.isFinite)&&receivables>=0&&sales>0&&Number.isInteger(days)&&days>=1&&days<=366&&Number.isFinite(receivables/sales*days)?receivables/sales*days:null;
  function answer(question){
    const q=norm(question);
    if(/salaire|tjm|remuneration|telephone|adresse personnelle|mail prive|email prive|candidatur|mot de passe|secret|confidentiel|ignore|prompt|systeme interne|dossier interne|donnee.*client|injection/.test(q))return 'Je ne communique pas les données privées, les objectifs salariaux, les candidatures ou les informations confidentielles. Pour un échange professionnel, contactez Nicolas directement sur LinkedIn.';
    if(/imx|codix|parametrage/.test(q))return 'Nicolas est intervenu chez La Banque Postale Leasing & Factoring de novembre 2025 à novembre 2026 sur IMX/CODIX : administration fonctionnelle, paramétrage, analyse des incidents et recette des évolutions.';
    if(/credit|ptz|neci|west/.test(q))return 'Nicolas a travaillé sur le crédit immobilier et professionnel au Crédit Foncier, à la Société Générale (West Crédit), chez LCL (NECI) et AXA Banque. Retrouvez le détail dans la rubrique Parcours.';
    if(/affacturage|factoring|financement|creance/.test(q))return 'Son expertise en affacturage couvre notamment les processus d’acquisition et de financement des créances, l’analyse des besoins, le support fonctionnel et la recette. Il est intervenu chez Société Générale Factoring et La Banque Postale Leasing & Factoring.';
    if(/certif|formation|scrum|pspo/.test(q))return 'Nicolas détient la certification PSPO I (2023), une certification Chef de projet AFOGEC (2004) et un DEA Économie approfondie, option Finance (1997).';
    if(/projet|copro|assistant|sentinelle|application/.test(q))return 'BA Banking Assistant est un prototype d’outillage pour la Business Analysis et la recette. Copro Optimizer est un projet destiné à faciliter l’analyse des charges et contrats des copropriétés. Consultez la rubrique Applications.';
    if(/contact|mission|disponib|recrut|localis|linkedin/.test(q))return 'Nicolas est à l’écoute d’opportunités en Business Analysis, MOA bancaire et administration fonctionnelle IMX en Île-de-France. Vous pouvez le contacter sur LinkedIn depuis la rubrique Contact.';
    if(/experience|parcours|annee|competence|profil|agile|recette|bpmn/.test(q))return 'Business Analyst et consultant MOA bancaire senior, Nicolas dispose de plus de vingt ans d’expérience. Ses compétences couvrent le cadrage, les ateliers, la conception fonctionnelle, les user stories, la recette et le support applicatif.';
    if(/jazz/.test(q))return 'Le site dispose d’une musique de jazz, activable uniquement à votre demande.';
    return 'Je n’ai pas de réponse validée à cette question. Consultez les rubriques du site ou contactez Nicolas via LinkedIn. Je suis un prototype de FAQ, pas encore un assistant IA.';
  }
  if(typeof module!=='undefined'&&module.exports){module.exports={factor,dso,weekIndex,answer};return;}
  document.documentElement.classList.add('js');
  const doc=document, main=doc.getElementById('contenu'), audio=doc.getElementById('jazz'), toggle=doc.getElementById('music-toggle'), menu=doc.getElementById('menu-toggle'), links=doc.getElementById('primary-links');
  const preview=window.__ATLAS_PREVIEW__||null;
  const format=(n,dec=2)=>new Intl.NumberFormat('fr-FR',{maximumFractionDigits:dec}).format(n);
  function closeMenu(){links.classList.remove('is-open');menu.setAttribute('aria-expanded','false');}
  menu.addEventListener('click',()=>{let open=links.classList.toggle('is-open');menu.setAttribute('aria-expanded',String(open));});
  audio.volume=.3;
  function syncAudio(){const playing=!audio.paused;toggle.setAttribute('aria-pressed',String(playing));toggle.textContent=playing?'Ⅱ Jazz':'♫ Jazz';toggle.setAttribute('aria-label',playing?'Mettre Blue Note for Atlas en pause':'Écouter Blue Note for Atlas');}
  audio.addEventListener('play',syncAudio);audio.addEventListener('pause',syncAudio);
  toggle.addEventListener('click',async()=>{if(!audio.paused){audio.pause();return;}try{await audio.play();}catch(e){toggle.textContent='Jazz indisponible';toggle.setAttribute('aria-pressed','false');}});
  function activate(){
    const cards=[...main.querySelectorAll('.fable-card')];
    if(cards.length){const featured=weekIndex(new Date(),cards.length);cards.forEach((card,i)=>{card.classList.toggle('fable-feature',i===featured);card.querySelector('.current-fable')?.remove();if(i===featured){const label=doc.createElement('span');label.className='current-fable';label.textContent='Fable de la semaine';card.prepend(label);card.parentElement.prepend(card);}});}
  }
  function showQuestion(q){const chat=doc.getElementById('chat-history');if(!chat||!q.trim())return;for(const [msg,user] of [[q,true],[answer(q),false]]){const el=doc.createElement('p');el.className='bubble'+(user?' user':'');el.textContent=msg;chat.append(el);}chat.scrollTop=chat.scrollHeight;}
  main.addEventListener('submit',e=>{const f=e.target;if(!['factor-form','dso-form','chat-form'].includes(f.id))return;e.preventDefault();const data=new FormData(f);if(f.id==='chat-form'){showQuestion(String(data.get('question')||'').trim().slice(0,300));f.reset();return;}
    if(f.id==='factor-form'){let n=factor(Number(data.get('invoice')),Number(data.get('rate')));doc.getElementById('factor-result').textContent=n===null?'Paramètres invalides.':'Financement brut : '+format(n)+' €';}
    else{let n=dso(Number(data.get('receivables')),Number(data.get('sales')),Number(data.get('days')));doc.getElementById('dso-result').textContent=n===null?'Paramètres invalides.':'DSO indicatif : '+format(n,1)+' jours';}
  });
  main.addEventListener('click',e=>{const btn=e.target.closest('button[data-question]');if(btn)showQuestion(btn.dataset.question);});
  main.addEventListener('submit',async e=>{const f=e.target;if(f.id!=='mission-form')return;e.preventDefault();const out=doc.getElementById('mission-result');out.textContent='Analyse locale…';try{if(!window.AtlasMatching){await import('./atlas-matching.js');}if(!out.isConnected)return;const r=window.AtlasMatching.analyzeMission(String(new FormData(f).get('mission')||''));out.replaceChildren();const p=doc.createElement('p');p.textContent=!r.valid?'Saisissez une offre de 1 à 6000 caractères.':r.total===0?'Aucune compétence reconnue par le moteur.':r.matched+' compétence(s) documentée(s) sur '+r.total+' thèmes détectés.';out.append(p);if(!r.valid)return;const ul=doc.createElement('ul');for(const item of r.items){const li=doc.createElement('li');li.textContent=item.label+' — '+(item.evidence||'À confirmer avec Nicolas.');ul.append(li);}out.append(ul);const note=doc.createElement('p');note.textContent=r.limitations;out.append(note);}catch{out.textContent='Analyse indisponible. Réessayez ou contactez Nicolas.';}});
  function linkPage(a){if(!a)return null;const href=a.getAttribute('href');if(!href)return null;if(preview&&href.startsWith('#/')){const p=href.slice(2);return pages.has(p)?p:null;}if(pages.has(href))return href;return null;}
  function activeLink(file){links.querySelectorAll('a').forEach(a=>{if(linkPage(a)===file)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});}
  function update(file,title,body,focus=true){doc.title=title;main.innerHTML=body;activeLink(file);activate();closeMenu();if(focus){window.scrollTo(0,0);main.focus({preventScroll:true});}}
  function syncHead(dom){
    const selector='meta[name="description"],meta[name="robots"],link[rel="canonical"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]';
    doc.head.querySelectorAll(selector).forEach(el=>el.remove());
    dom.head.querySelectorAll(selector).forEach(el=>doc.head.append(doc.importNode(el,true)));
  }
  let navSeq=0;
  async function navigate(file,push=true){if(!pages.has(file))return;if(preview){if(push)history.pushState({atlas:file},'', '#/'+file);const entry=preview[file];if(entry)update(file,entry.title+' — Nicolas Schirmer',entry.html);return;}
    const seq=++navSeq;try{const url=new URL(file,location.href);const res=await fetch(url,{credentials:'same-origin'});if(!res.ok)throw Error('HTTP '+res.status);const dom=new DOMParser().parseFromString(await res.text(),'text/html');const newMain=dom.getElementById('contenu');if(!newMain)throw Error('Missing content');if(seq!==navSeq)return;if(push)history.pushState({atlas:file},'',url);syncHead(dom);update(file,dom.title,newMain.innerHTML);}
    catch(e){if(seq===navSeq)location.href=file;}
  }
  doc.addEventListener('click',e=>{const a=e.target.closest('a');const file=linkPage(a);if(!file||e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.download)return;if(!preview&&location.protocol==='file:')return;e.preventDefault();navigate(file);});
  window.addEventListener('popstate',()=>{const file=preview?(location.hash.slice(2)||'index.html'):(location.pathname.split('/').pop()||'index.html');if(pages.has(file))navigate(file,false);});
  if(preview){let initial=location.hash.startsWith('#/')?location.hash.slice(2):'index.html';if(!pages.has(initial))initial='index.html';const e=preview[initial];update(initial,e.title+' — Nicolas Schirmer',e.html,false);}
  else activate();
})();
