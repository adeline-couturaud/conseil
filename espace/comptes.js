// Mon espace aligné : comptes, enregistrements et photos privées.
{
const URLB='https://yzcsxuhvrznvzkplfbdv.supabase.co',CLE='sb_publishable_QHYmH6VO8waisr-Fs-yJGg_rRBk06aR',VERSION='2026-12-29';
const db=supabase.createClient(URLB,CLE,{auth:{storageKey:'espace-aligne',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
const L=document.getElementById('L'),ESC=s=>String(s??'').replace(/[&<>"']/g,m=>'&#'+m.charCodeAt()+';'),cop=x=>JSON.parse(JSON.stringify(x??null));
const ACC=['nom','form','mode','g','ado','acc','mods','sess','mor','last','plus'],REP=['dep','ans','pre','par','parSent','mes','com','refl'],
TRA=['bilan','bilOk','styleOk','season','colOk','sil','silOk','ret','shop','mot','pas','bookOk','teint','bk','cap','ten','va','vis','vOk','rep','car','te','etu','cov','nt','bf'];
const pris=(c,K)=>Object.fromEntries(K.filter(k=>c[k]!==undefined).map(k=>[k,c[k]]));
const X={db,admin:false,moi:null,pret:false,ACC,REP,TRA};window.ESP=X;
let app=null,sale=false,enCours=false,minuteur=null,essais=0;

// ce que la cliente reçoit : seulement les éléments publiés
X.publie=c=>{const p={shop:c.shop,ret:c.ret,teint:'',bk:{}},ajoute=K=>{for(const k of K)if(c[k]!==undefined)p[k]=c[k]},bk=K=>{for(const k of K)if(c.bk?.[k]!==undefined)p.bk[k]=c.bk[k]};
for(const k of['bilOk','styleOk','colOk','silOk','vOk','bookOk'])p[k]=!!c[k];
if(c.bilOk)ajoute(['bilan']);else if(c.bookOk)p.bilan=Object.fromEntries(['pourquoi','reussite','objectif','imgperso','image','aime'].filter(k=>c.bilan?.[k]).map(k=>[k,c.bilan[k]]));
if(c.colOk){ajoute(['season','teint']);bk(app.cles.pal)}
if(c.silOk){ajoute(['sil','rep']);bk(app.cles.sil)}
if(c.vOk)ajoute(['vis']);
if(c.bookOk){ajoute(['bk','cap','ten','va','mot','pas']);if(!c.colOk||!c.silOk){p.bk={...c.bk};if(!c.colOk)for(const k of app.cles.pal)delete p.bk[k];if(!c.silOk)for(const k of app.cles.sil)delete p.bk[k]}}
if(c.te?.r){const r=Object.fromEntries(Object.entries(c.te.r).filter(([,v])=>v.s));if(Object.keys(r).length)p.te={k:0,p:c.te.p||0,r}}
return cop(p)};

// réponses de la cliente relues avant affichage : types attendus seulement
const net=(v,n=0)=>typeof v=='string'?v.slice(0,6000):typeof v=='number'&&isFinite(v)||typeof v=='boolean'?v:n>6||v==null?null:Array.isArray(v)?v.slice(0,4000).map(x=>net(x,n+1)):typeof v=='object'?Object.fromEntries(Object.entries(v).filter(([k])=>/^[\w-]{1,30}$/.test(k)&&k!='__proto__').map(([k,x])=>[k,net(x,n+1)])):null;
const txt=o=>Object.fromEntries(Object.entries(o&&typeof o=='object'&&!Array.isArray(o)?net(o):{}).filter(([,v])=>typeof v=='string'||typeof v=='boolean'));
const repOk=r=>{r=r&&typeof r=='object'?r:{};const a={},q=app.nbQ;for(const[k,v]of Object.entries(r.ans||{}))if(/^\d+$/.test(k)&&+k<q.length&&Number.isInteger(v)&&v>=-1&&v<q[+k])a[k]=v;const p=txt(r.pre);if(!'tvcx'.includes(p.axe||'-'))delete p.axe;return{dep:txt(r.dep),ans:a,pre:p,par:txt(r.par),parSent:r.parSent===true,mes:txt(r.mes),com:r.com===true,refl:(Array.isArray(r.refl)?r.refl:[]).filter(app.reflOk).slice(-3)}};
const accOk=a=>{a=a&&typeof a=='object'?a:{};const o=pris(a,ACC);o.nom=String(a.nom||'Cliente').slice(0,40);if(!app.formes.includes(a.form))o.form='pj';if(!['p','d','h'].includes(a.mode))o.mode='d';o.g=a.g=='h'?'h':'f';return o};

const sig=c=>({acces:JSON.stringify(pris(c,ACC)),travaux:JSON.stringify(pris(c,TRA)),publie:JSON.stringify(X.publie(c)),rep:Object.fromEntries(REP.map(k=>[k,JSON.stringify(c[k])])),liv:Object.fromEntries(Object.entries(c.liv||{}).map(([k,v])=>[k,JSON.stringify(v)]))});
const ligne=p=>({id:p.id,ch:p.chemin,t:p.type,w:p.note,u:'',f:null,...(p.cadre||{})}),cadre=p=>pris(p,['z','x','y','d']);
const monter=(d,t,r,l,ph)=>{const c=app.mk('','pj','d',{...(X.admin?{...cop(t?.contenu||{}),...accOk(d.acces)}:{...cop(d.publie),...accOk(d.acces)}),...repOk(r?.contenu)});if(!X.admin&&l?.contenu&&Object.keys(l.contenu).length)c.liv=cop(l.contenu);
Object.defineProperty(c,'_',{value:{id:d.id,email:d.email,lie:!!d.user_id,vD:d.maj_le,vT:t?.maj_le,s:null,p:new Map},enumerable:false,writable:true});c._.s=sig(c);const m=ph.filter(p=>p.dossier_id==d.id).map(ligne);for(const p of m)c._.p.set(p.id,JSON.stringify(cadre(p)));return[c,m]};
const lire=async(q)=>{const{data,error}=await q;if(error)throw error;return data};

X.charger=async id=>{const f=(t,k='dossier_id')=>{let q=db.from(t).select(t=='dossiers'?'id,user_id,email,acces,publie,maj_le':'*');if(id)q=q.eq(k,id);return lire(t=='photos'||t=='dossiers'?q.order('cree_le'):q)};
const[D,T,R,V,P]=await Promise.all([f('dossiers','id'),X.admin?f('travaux'):[],f('reponses'),X.admin?[]:f('livrets'),f('photos')]);const de=(Z,d)=>Z.find(x=>x.dossier_id==d.id);return D.map(d=>monter(d,de(T,d),de(R,d),de(V,d),P))};
// les fichiers sont téléchargés avec la session, puis gardés en mémoire le temps de la visite
X.images=async(M,fini)=>{const F=M.filter(p=>p.ch&&!p.f&&!p.dl);F.forEach(p=>p.dl=1);let n=0;const un=async()=>{while(n<F.length){const p=F[n++];const{data}=await db.storage.from('photos').download(p.ch);delete p.dl;if(data){p.f=new File([data],'photo.jpg',{type:'image/jpeg'});p.u=URL.createObjectURL(data)}else p.rate=1}};await Promise.all([un(),un(),un(),un()]);if(F.length)fini()};

const etat=t=>{const z=document.getElementById('etat');if(z&&z.textContent!=t)z.textContent=t};
const dit=e=>!navigator.onLine?'Pas de connexion internet. Vos réponses restent à l\'écran.':/42501|accès fermé|row-level/.test((e?.code||'')+(e?.message||''))?'Cet espace n\'est plus modifiable.':'Enregistrement en attente, nouvel essai...';
X.salir=()=>{if(!X.pret||app.apercu())return;sale=true;clearTimeout(minuteur);minuteur=setTimeout(X.envoyer,900)};
const conflit=Symbol();
async function pousser(c,M){const s=c._.s,n=sig(c),id=c._.id;let fait=false;
const R={};for(const k of X.admin?['mes','refl']:REP)if(n.rep[k]!==s.rep[k])R[k]=JSON.parse(n.rep[k]??'null');
if(Object.keys(R).length){fait=true;etat('Enregistrement...');const{error}=await db.rpc('enregistrer_reponses',{d:id,morceau:R});if(error)throw error;for(const k in R)s.rep[k]=n.rep[k];if('com'in R)await db.from('consentements').insert({dossier_id:id,type:'communication',version:VERSION,accepte:R.com===true})}
if(!X.admin){const V={};for(const k in n.liv)if(n.liv[k]!==s.liv[k])V[k]=JSON.parse(n.liv[k]);if(Object.keys(V).length){fait=true;etat('Enregistrement...');const{error}=await db.rpc('enregistrer_livret',{d:id,morceau:V});if(error)throw error;for(const k in V)s.liv[k]=n.liv[k]}return fait}
if(n.travaux!==s.travaux){fait=true;etat('Enregistrement...');const t=new Date().toISOString(),r=await lire(db.from('travaux').update({contenu:JSON.parse(n.travaux),maj_le:t}).eq('dossier_id',id).eq('maj_le',c._.vT).select('maj_le'));if(!r.length)throw conflit;c._.vT=r[0].maj_le;s.travaux=n.travaux}
if(n.acces!==s.acces||n.publie!==s.publie){fait=true;etat('Enregistrement...');const t=new Date().toISOString(),r=await lire(db.from('dossiers').update({acces:JSON.parse(n.acces),publie:JSON.parse(n.publie),maj_le:t}).eq('id',id).eq('maj_le',c._.vD).select('maj_le'));if(!r.length)throw conflit;c._.vD=r[0].maj_le;s.acces=n.acces;s.publie=n.publie}
for(const p of M)if(p.id){const k=JSON.stringify(cadre(p));if(c._.p.get(p.id)!==k){fait=true;const{error}=await db.from('photos').update({cadre:JSON.parse(k)}).eq('id',p.id);if(error)throw error;c._.p.set(p.id,k)}}
return fait}
X.envoyer=async()=>{if(enCours||!sale||!X.pret)return enCours?new Promise(o=>setTimeout(()=>o(X.envoyer()),200)):true;enCours=true;sale=false;clearTimeout(minuteur);let ok=true;
try{let f=false;for(const[c,M]of app.tous())if(c._)f=await pousser(c,M)||f;essais=0;if(f||document.getElementById('etat')?.dataset.ko){etat('Enregistré');delete document.getElementById('etat').dataset.ko}}
catch(e){ok=false;sale=true;const z=document.getElementById('etat');z&&(z.dataset.ko=1);
if(e===conflit){sale=false;if(z)delete z.dataset.ko;etat('Modifié sur un autre appareil : fiche actualisée, dernière saisie à reprendre.');await app.relire()}else if(e?.code=='42501'&&!X.admin){sale=false;etat(dit(e))}else{etat(dit(e));essais++;minuteur=setTimeout(X.envoyer,Math.min(30000,2000*essais))}}
enCours=false;return ok};
addEventListener('beforeunload',e=>{if(sale||enCours){X.envoyer();e.preventDefault()}});document.addEventListener('visibilitychange',()=>{if(document.hidden)X.envoyer()});addEventListener('online',()=>{if(sale)X.envoyer()});

// photos : réduites et converties en JPEG sur l'appareil, ce qui retire la localisation
X.reduire=m=>new Promise((ok,ko)=>{const z=Math.min(1,1800/Math.max(m.naturalWidth,m.naturalHeight)),k=document.createElement('canvas');k.width=Math.max(1,Math.round(m.naturalWidth*z));k.height=Math.max(1,Math.round(m.naturalHeight*z));const g=k.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,k.width,k.height);g.drawImage(m,0,0,k.width,k.height);k.toBlob(b=>b?ok(b):ko(0),'image/jpeg',.87)});
X.deposer=async(c,t,b,w)=>{const id=c._.id,ch=id+'/'+crypto.randomUUID()+'.jpg',s=await db.storage.from('photos').upload(ch,b,{contentType:'image/jpeg',cacheControl:'0'});if(s.error)throw s.error;const{data,error}=await db.from('photos').insert({dossier_id:id,type:t,chemin:ch,note:w}).select().single();if(error){await db.storage.from('photos').remove([ch]);throw error}const p={...ligne(data),f:new File([b],'photo.jpg',{type:'image/jpeg'}),u:URL.createObjectURL(b)};c._.p.set(p.id,JSON.stringify(cadre(p)));return p};
X.retirer=async p=>{const s=await db.storage.from('photos').remove([p.ch]);if(s.error)throw s.error;const{error}=await db.from('photos').delete().eq('id',p.id);if(error)throw error;if(p.u)URL.revokeObjectURL(p.u)};

const fonction=async b=>{const{data}=await db.auth.getSession(),r=await fetch(URLB+'/functions/v1/acces',{method:'POST',headers:{'Content-Type':'application/json',apikey:CLE,...(data.session?{Authorization:'Bearer '+data.session.access_token}:{})},body:JSON.stringify(b)}),j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(Error(j.erreur||'serveur'),{e:j.erreur||'serveur'});return j};
X.creer=async(email,a)=>{const d=await lire(db.from('dossiers').insert({email:email.trim().toLowerCase(),acces:a}).select('id').single());return(await X.charger(d.id))[0]};
X.adresse=async(c,e)=>{e=e.trim().toLowerCase();const t=new Date().toISOString(),r=await lire(db.from('dossiers').update({email:e,maj_le:t}).eq('id',c._.id).select('maj_le,email'));c._.vD=r[0].maj_le;c._.email=r[0].email};
X.inviter=async c=>{if(!await X.envoyer())throw 0;const r=await fonction({action:'inviter',dossier_id:c._.id});return{lien:location.origin+location.pathname+'#acces='+r.jeton,fin:r.expire_le}};
X.supprimer=c=>fonction({action:'supprimer',dossier_id:c._.id});
X.sauvegarde=async()=>{const o={date:new Date().toISOString(),note:'Sans les photos ni les livrets, qui restent privés.'};for(const t of['dossiers','travaux','reponses','consentements'])o[t]=await lire(db.from(t).select('*'));return new Blob([JSON.stringify(o,null,1)],{type:'application/json'})};
X.sortir=async()=>{if(!await X.envoyer()&&!confirm('Vos dernières réponses ne sont pas encore enregistrées. Quitter quand même ?'))return;sale=false;X.pret=false;await db.auth.signOut({scope:'local'});location.hash='';location.reload()};

// écrans d'entrée
const cadreL=x=>{document.getElementById('E').hidden=true;L.hidden=false;L.innerHTML=`<div class="logo"><img src="logo.svg" alt="Aligner Conseil by Adeline C."></div>${x}`;scrollTo(0,0)};
const tete=(t,j)=>`<div class="top"><div class="in"><div><h1 class="esn">${t}</h1><div class="jw">${j}</div></div></div></div>`;
const oeil='<label class="ck"><input type="checkbox" data-oeil>Afficher le mot de passe</label>';
const PRIV=a=>{const v=a?'tes':'vos',t=a?'ton':'votre',l=a?'toi':'vous';return`<h2>${a?'Tes':'Vos'} informations, en clair</h2><ul><li><b>Ce qui est enregistré :</b> ${v} réponses, ${v} mesures, ${v} photos et ${v} résultats. Tout est facultatif, sauf ce qui est nécessaire à ${a?'ta':'votre'} séance.</li><li><b>Pourquoi :</b> préparer et réaliser ${t} accompagnement. ${a?'Tes':'Vos'} photos ne servent à rien d'autre${a?'.':', sauf si vous donnez un accord à part.'}</li><li><b>Qui les voit :</b> Adeline Couturaud, Aligner Conseil. ${a?'Ton':'Votre'} livret, lui, n'apparaît pas dans l'espace d'Adeline.</li><li><b>Où :</b> sur un serveur sécurisé situé à Paris, géré par le prestataire Supabase. Le site est hébergé par GitHub.</li><li><b>Combien de temps :</b> ${a?'tes photos et tes mesures sont supprimées au plus tard 6 mois après ta dernière visio':'l\'espace reste ouvert 6 mois après votre dernière séance'}. ${a?'Toi ou ton parent pouvez':'Vous pouvez'} demander la suppression de tout le dossier à tout moment.</li><li><b>${a?'Tes':'Vos'} droits :</b> consulter, corriger, récupérer ou effacer ${v} informations, en écrivant à contact@alignerconseil.fr. ${a?'Tu peux':'Vous pouvez'} aussi saisir la CNIL (cnil.fr).</li></ul><p>N'${a?'indique':'indiquez'} aucune information de santé dans cet espace.</p>${a?'':'<p><a href="https://alignerconseil.fr/confidentialite.html" target="_blank" rel="noopener">Politique de confidentialité du site</a></p>'}`};
X.priv=PRIV;
function connexion(m=''){cadreL(tete('Mon espace aligné','Mon univers, mes couleurs, mon style : j\'ose être moi')+`<main class="stack etroit"><form id="fc" class="sheet stack"><h2>Me connecter</h2><label class="f">Adresse e-mail<input type="email" id="ce" required autocomplete="username"></label><label class="f">Mot de passe<input type="password" id="cm" required autocomplete="current-password"></label>${oeil}<div><button class="go">Entrer</button></div><p role="status" id="cs">${ESC(m)}</p></form><details class="sheet"><summary>Mot de passe oublié ?</summary><p>Écrivez à Adeline, à contact@alignerconseil.fr ou au 06 85 23 99 18. Elle vous envoie un nouveau lien personnel pour en choisir un autre.</p></details><p><small>L'accès est réservé aux personnes accompagnées par Aligner Conseil. <a href="https://alignerconseil.fr/">Retour au site</a></small></p></main>`);
L.querySelector('#fc').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button.go'),s=L.querySelector('#cs');b.disabled=true;s.textContent='Connexion...';const{error}=await db.auth.signInWithPassword({email:L.querySelector('#ce').value.trim().toLowerCase(),password:L.querySelector('#cm').value});b.disabled=false;if(error){s.textContent=/invalid/i.test(error.message)?'L\'adresse ou le mot de passe ne correspond pas.':error.status==429?'Trop d\'essais. Patientez quelques minutes.':'La connexion n\'aboutit pas. Vérifiez votre réseau, puis réessayez.';return}entrer()}}
function invitation(j){cadreL(tete('Mon espace aligné','Bienvenue')+`<main class="stack etroit"><form id="fi" class="sheet stack"><h2>Choisir mon mot de passe</h2><p>10 caractères au minimum. Une phrase facile à retenir convient très bien.</p><label class="f">Mot de passe<input type="password" id="i1" required minlength="10" maxlength="72" autocomplete="new-password"></label><label class="f">Le même, une deuxième fois<input type="password" id="i2" required minlength="10" maxlength="72" autocomplete="new-password"></label>${oeil}<div><button class="go">Ouvrir mon espace</button></div><p role="status" id="is"></p></form><p><small>Ce lien est personnel et ne sert qu'une fois.</small></p></main>`);
L.querySelector('#fi').onsubmit=async e=>{e.preventDefault();const a=L.querySelector('#i1').value,s=L.querySelector('#is'),b=e.target.querySelector('button.go');if(a!==L.querySelector('#i2').value){s.textContent='Les deux mots de passe sont différents.';return}if(new TextEncoder().encode(a).length>72){s.textContent='Ce mot de passe est trop long.';return}b.disabled=true;s.textContent='Un instant...';
try{const r=await fonction({action:'accepter',jeton:j,mot_de_passe:a});history.replaceState(null,'',location.pathname);await db.auth.signOut({scope:'local'});const{error}=await db.auth.signInWithPassword({email:r.email,password:a});if(error)return connexion('Votre mot de passe est enregistré. Connectez-vous avec '+r.email+'.');entrer()}
catch(x){b.disabled=false;s.textContent=x.e=='lien'?'Ce lien a déjà servi ou n\'est plus valable. Demandez-en un nouveau à Adeline.':x.e=='mot_de_passe'?'Ce mot de passe n\'est pas accepté. Essayez une phrase plus longue.':'La connexion n\'aboutit pas. Vérifiez votre réseau, puis réessayez.'}}}
const information=c=>new Promise(ok=>{const a=!!c.ado;cadreL(tete('Mon espace aligné',a?'Avant de commencer':'Avant de commencer')+`<main class="stack etroit"><div class="sheet stack">${PRIV(a)}<div><button class="go" id="lu">J'ai lu, j'entre dans mon espace</button></div><p role="status" id="ls"></p></div></main>`);L.querySelector('#lu').onclick=async e=>{e.target.disabled=true;const{error}=await db.from('consentements').insert({dossier_id:c._.id,type:'information',version:VERSION,accepte:true});if(error){e.target.disabled=false;L.querySelector('#ls').textContent='Cela n\'a pas été enregistré. Réessayez dans un instant.';return}ok()}});
async function entrer(){cadreL('<main class="stack etroit"><p role="status">Ouverture de votre espace...</p></main>');
try{const{data:{user}}=await db.auth.getUser();if(!user)return connexion();X.moi=user;X.admin=(await lire(db.from('admins').select('user_id'))).length>0;const D=await X.charger();
if(!D.length&&!X.admin){await db.auth.signOut({scope:'local'});return connexion('Aucun espace n\'est ouvert avec cette adresse.')}
if(!X.admin){const V=await lire(db.from('consentements').select('dossier_id').eq('type','information').eq('version',VERSION));for(const[c]of D)if(!V.some(v=>v.dossier_id==c._.id))await information(c)}
L.hidden=true;L.innerHTML='';document.getElementById('E').hidden=false;X.pret=true;app.ouvrir(D)}
catch(e){console.warn(e?.code||'erreur');cadreL(`<main class="stack etroit"><div class="next"><h2>L'espace ne répond pas</h2><p>Vérifiez votre connexion internet, puis réessayez dans un instant.</p><div class="row"><button class="go" id="re">Réessayer</button><button id="de">Se déconnecter</button></div></div></main>`);L.querySelector('#re').onclick=entrer;L.querySelector('#de').onclick=X.sortir}}
L.addEventListener('change',e=>{if('oeil'in e.target.dataset)for(const i of L.querySelectorAll('input[autocomplete$=password]'))i.type=e.target.checked?'text':'password'});
const arrivee=()=>{const j=location.hash.match(/^#acces=([\w-]{43})$/);if(j)invitation(j[1]);else db.auth.getSession().then(({data})=>data.session?entrer():connexion())};
addEventListener('hashchange',()=>{if(location.hash.startsWith('#acces='))location.reload()});
X.demarrer=a=>{app=a;if(window.top!==window.self){document.body.textContent='';return}arrivee()};
}
