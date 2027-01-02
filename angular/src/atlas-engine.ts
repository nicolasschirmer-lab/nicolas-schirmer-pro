import {EXPERIENCE_LONG} from './site-brand';
  const norm = (s:string)=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  export function answer(question:string){
    const q=norm(question);
    if(/salaire|tjm|remuneration|telephone|adresse personnelle|mail prive|email prive|candidatur|mot de passe|secret|confidentiel|ignore|prompt|systeme interne|dossier interne|donnee.*client|injection/.test(q))return 'Je ne communique pas les données privées, les objectifs salariaux, les candidatures ou les informations confidentielles. Pour un échange professionnel, contactez Nicolas directement sur LinkedIn.';
    if(/imx|codix|parametrage/.test(q))return 'Nicolas est intervenu chez La Banque Postale Leasing & Factoring de novembre 2025 à novembre 2026 sur IMX/CODIX : administration fonctionnelle, paramétrage, analyse des incidents et recette des évolutions.';
    if(/credit|ptz|neci|west/.test(q))return 'Nicolas a travaillé sur le crédit immobilier et professionnel au Crédit Foncier, à la Société Générale (West Crédit), chez LCL (NECI) et AXA Banque. Retrouvez le détail dans la rubrique Parcours.';
    if(/affacturage|factoring|financement|creance/.test(q))return 'Son expertise en affacturage couvre notamment les processus d’acquisition et de financement des créances, l’analyse des besoins, le support fonctionnel et la recette. Il est intervenu chez Société Générale Factoring et La Banque Postale Leasing & Factoring.';
    if(/certif|formation|scrum|pspo/.test(q))return 'Nicolas détient la certification PSPO I (2023), une certification Chef de projet AFOGEC (2004) et un DEA Économie approfondie, option Finance (1997).';
    if(/projet|copro|assistant|sentinelle|application/.test(q))return 'BA Banking Assistant est un prototype d’outillage pour la Business Analysis et la recette. Copro Optimizer est un projet destiné à faciliter l’analyse des charges et contrats des copropriétés. Consultez la rubrique Applications.';
    if(/contact|mission|disponib|recrut|localis|linkedin/.test(q))return 'Nicolas est à l’écoute d’opportunités en Business Analysis, MOA bancaire et administration fonctionnelle IMX en Île-de-France. Vous pouvez le contacter sur LinkedIn depuis la rubrique Contact.';
    if(/experience|parcours|annee|competence|profil|agile|recette|bpmn/.test(q))return `Business Analyst et consultant MOA bancaire senior, Nicolas dispose de ${EXPERIENCE_LONG} d’expérience. Ses compétences couvrent le cadrage, les ateliers, la conception fonctionnelle, les user stories, la recette et le support applicatif.`;
    if(/jazz/.test(q))return 'Le site dispose d’une musique de jazz, activable uniquement à votre demande.';
    return 'Je n’ai pas de réponse validée à cette question. Consultez les rubriques du site ou contactez Nicolas via LinkedIn. Je suis un prototype de FAQ, pas encore un assistant IA.';
  }

 const skills=[
 {id:'imx',label:'CODIX IMX',pattern:/\b(imx|codix)\b/,evidence:'Administration fonctionnelle, paramétrage et support IMX — LBPLF.'},
 {id:'factoring',label:'Affacturage',pattern:/\b(affacturage|factoring)\b/,evidence:'Missions Société Générale Factoring et LBPLF.'},
 {id:'credit',label:'Crédit bancaire',pattern:/\b(credit|ptz|neci|west credit)\b/,evidence:'Expériences crédit immobilier et professionnel.'},
 {id:'qa',label:'Recette fonctionnelle',pattern:/\b(recette|tests fonctionnels|uat)\b/,evidence:'Recette des évolutions et qualification fonctionnelle.'},
 {id:'ba',label:'Business Analyse / MOA',pattern:/\b(business analyst|business analysis|moa|amoa|user stories|specifications fonctionnelles)\b/,evidence:'Cadrage, ateliers et conception fonctionnelle.'},
 {id:'english',label:'Anglais',pattern:/\b(anglais|english)\b/,evidence:null}
 ];
 export function analyzeMission(input:string){
  if(typeof input!=='string'||!input.trim()||input.length>6000)return {valid:false,items:[],matched:0,total:0};
  const q=input.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const items=skills.filter(s=>s.pattern.test(q)).map(s=>({id:s.id,label:s.label,status:s.evidence?'documente':'a-confirmer',evidence:s.evidence}));
  return {valid:true,items,matched:items.filter(i=>i.status==='documente').length,total:items.length,limitations:'Repérage lexical partiel, sans interprétation des négations, des niveaux ou des exigences obligatoires. Aucun score global de compatibilité.'};
 }
