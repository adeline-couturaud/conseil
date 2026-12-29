// espace ado : passage du « vous » au « tu » sur les textes de l'interface
const TUV={voulez:'veux',pouvez:'peux',savez:'sais','êtes':'es',avez:'as',choisissez:'choisis',remplissez:'remplis',recevrez:'recevras',relirez:'reliras','vérifierez':'vérifieras',serez:'seras',aurez:'auras',pourrez:'pourras',verrez:'verras',placerez:'placeras',aimeriez:'aimerais',auriez:'aurais',achetez:'achètes','préférez':'préfères',prenez:'prends',faites:'fais',sentez:'sens',devez:'dois',portez:'portes','complétez':'complètes',envoyez:'envoies',recevez:'reçois'},
TUI={choisissez:'choisis',construisez:'construis',sortez:'sors',attendez:'attends',tenez:'tiens',prenez:'prends','répondez':'réponds','écrivez':'écris',revenez:'reviens','complétez':'complète','préférez':'préfère','révélez':'révèle',faites:'fais',refaites:'refais',essayez:'essaie',envoyez:'envoie',appuyez:'appuie',achetez:'achète',mettez:'mets',soyez:'sois',ayez:'aie',voyez:'vois'},
TUF=/^(palette|base|silhouette|ligne|garde-robe|photo|planche|séance|saison|capsule|colorimétrie|grande|posture|présence|robe|réponse|sélection|teinte|voix|signature|voisine|douceur|chaleur|taille|personnalité|morphologie|marque|journée|vie|tenue|couleur|carte|peau|prise|dernière|première|prochaine|dominante|formule|visio|chambre|bouche|barbe|coiffure)/i,
VO=/^[aeiouyàâéèêëîïôûh]/i,TUX=/^(chez|assez|nez|rendez)$/i;
const cap=(m,x)=>/^[A-ZÉÊÀ]/.test(m)?x[0].toUpperCase()+x.slice(1):x;
function TU(s){if(!s||!/vous|votre|vos\b|ez\b|faites/i.test(s))return s;const R=/rendez-vous/gi,K=[];s=s.replace(R,m=>{K.push(m);return'\u0001'});const L='A-Za-zÀ-ÿœ',E=`(?![${L}])`,B=`(?<![${L}])`;
s=s.replace(/vous la vérifierez ensemble/g,'on la vérifiera ensemble').replace(/([Aa])vez-vous(?![A-Za-zÀ-ÿ])/g,(m,x)=>x+'s-tu').replace(/(et|et vous|,) dites(?![A-Za-zÀ-ÿ])/g,'$1 dis').replace(/vous les dites/g,'tu les dis').replace(/suivent vos courbes/g,'accompagnent ton allure').replace(new RegExp(`${B}diriez-vous`,'gi'),'dirais-tu').replace(new RegExp(`${B}([${L}]+ez)-vous${E}`,'gi'),(m,v)=>{const k=v.toLowerCase();return cap(v,TUI[k]||k.slice(0,-1))+'-toi'});
// sujet
s=s.replace(new RegExp(`${B}(vous) ((?:ne |n'|m'|le |la |les |l'|y |en )*)([${L}]+ez|êtes|faites)${E}`,'gi'),(m,p,q,v)=>{const k=v.toLowerCase();return cap(p,'tu')+' '+q+(TUV[k]||k.slice(0,-2)+'es')});
// impératif
s=s.replace(new RegExp(`${B}([${L}]+ez|faites|refaites)${E}`,'gi'),m=>{const k=m.toLowerCase();return TUX.test(k)?m:cap(m,TUI[k]||k.slice(0,-1))});
// complément
s=s.replace(new RegExp(`${B}(pour|à|chez|sur|avec|et|de|en|entre) vous${E}(?! [${L}]+(?:er|ir|re|oir)${E})`,'gi'),(m,p)=>p+' toi');
s=s.replace(new RegExp(`${B}(vous) ([${L}])`,'gi'),(m,p,n)=>VO.test(n)?cap(p,"t'")+n:cap(p,'te')+' '+n).replace(new RegExp(`${B}(vous)${E}`,'gi'),m=>cap(m,'toi'));
s=s.replace(new RegExp(`${B}(votre) ([${L}-]+)`,'gi'),(m,p,n)=>cap(p,TUF.test(n)&&!VO.test(n)?'ta':'ton')+' '+n).replace(new RegExp(`${B}(vos)${E}`,'gi'),m=>cap(m,'tes')).replace(new RegExp(`${B}(votre)${E}`,'gi'),m=>cap(m,'ton'));
return s.replace(/\u0001/g,()=>K.shift())}
function TUdom(z){const w=document.createTreeWalker(z,4);while(w.nextNode()){const n=w.currentNode;if(n.parentElement?.closest('textarea,script,style'))continue;const t=TU(n.data);if(t!=n.data)n.data=t}for(const e of z.querySelectorAll('[placeholder],[aria-label],[alt]'))for(const a of['placeholder','aria-label','alt'])if(e.hasAttribute(a)){const v=e.getAttribute(a),t=TU(v);if(t!=v)e.setAttribute(a,t)}}
