/* v111 (base v105) : associations repliées (titre + « + ») ; encadre "Les 12 grandes familles de bienfaits" ; "+" pour agrandir chaque encadre de la fiche (Fermer en bas) ; recherche (loupe) dans Associations, 11 associations de plus ; page "Cristals" (nouveau modele) : liste de cartes en ordre alphabetique, "Associations des cristals" (ajout / modification / suppression), "Mes intentions".
   Charge apres app-crystals.js : la fiche d'un cristal (photo, nom, mots, description, bienfaits, purification, intentions) reste celle de app-crystals.js.
   Donnees des cristaux : cle 'ag-crystals' (lue seulement ici, jamais ecrite). Associations : cle 'ag-cr-assoc' ([{id,n,s:[noms],d,i,p}]).
   Cadenas du Dream board ferme : tout se lit, rien ne se modifie. Tout est dans un try/catch. */
(function(){
  try{
    if(typeof visionPage==='undefined'||typeof isPast==='undefined'||typeof window.cryDet!=='function')return;
    var K='ag-crystals',KA='ag-cr-assoc',V=0,AI=-1,AR=0;
    function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
    function N(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim()}
    function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
    function lk(){try{return !!(JSON.parse(localStorage.getItem('ag-plk'))||{}).dream}catch(e){return false}}
    function C(){try{var o=JSON.parse(localStorage.getItem(K));if(o&&o.c)return o.c}catch(e){}return[]}
    function G(){try{var a=JSON.parse(localStorage.getItem(KA));if(Array.isArray(a))return a}catch(e){}return null}
    function sG(a){try{localStorage.setItem(KA,JSON.stringify(a))}catch(e){alert('Espace plein : impossible d’enregistrer.')}}
    var D=[
      {n:'Abondance en action',s:['Citrine','Apatite bleue','Septaria'],d:'La citrine attire la joie, l’apatite donne l’élan, la septaria apporte la patience.',i:'J’attire l’abondance, j’agis avec confiance et je laisse le temps faire.',p:'Sans eau pour l’apatite et la septaria : fumée, sélénite, lune. Citrine : pas de soleil prolongé.'},
      {n:'Clarté et concentration',s:['Œil de faucon','Apatite bleue','Quartz clair'],d:'Pour décider, étudier ou travailler l’esprit net.',i:'Je vois clairement, je me concentre sur l’essentiel.',p:'Fumée, sons, lune. Quartz clair : rinçage rapide possible.'},
      {n:'Amour de soi et douceur',s:['Rhodochrosite','Quartz rose','Flower agate'],d:'Pour se parler avec bienveillance et ouvrir le cœur.',i:'Je m’accueille avec douceur et j’ouvre mon cœur.',p:'Rhodochrosite sans eau. Quartz rose : pas de soleil prolongé.'},
      {n:'Calme et sommeil',s:['Améthyste','Célestine','Agate mousse'],d:'À poser près du lit ou pendant une pause.',i:'Je lâche la journée, mon esprit se pose.',p:'Célestine sans eau. Améthyste : pas de soleil prolongé.'},
      {n:'Ancrage et protection',s:['Agate noire','Septaria','Agate mousse'],d:'Pour les périodes de changement ou de fatigue.',i:'Je suis ancrée, protégée et à ma place.',p:'Septaria sans eau. Agates : rinçage rapide possible.'},
      {n:'Intuition et expression',s:['Labradorite','Chrysocolle','Apatite bleue'],d:'Pour écouter son intuition et oser dire les choses.',i:'Je fais confiance à mon intuition et j’exprime ma vérité.',p:'Sans eau : fumée, sons, sélénite, lune.'}];
    if(G()===null){D.forEach(function(g){g.id=nid()});sG(D)}
    var COL={amethyste:'#c4a8e6,#6d4aa3','oeil de faucon':'#7fa3b5,#2c4a5c',rhodochrosite:'#f2b8c6,#c86b88',chrysocolle:'#7fd0cc,#1f8a9a',cornaline:'#f4a76b,#c2491f','agate cornaline':'#f4a76b,#c2491f',citrine:'#f7e1a1,#d9a93a','apatite bleue':'#6fc0e0,#1e6fa8',septaria:'#e4cf9b,#8a6a3a',labradorite:'#8fa4b0,#3b4a5a','agate noire':'#9a9aa6,#2a2a33','agate mousse':'#b7d3b0,#5d8a62','quartz rose':'#fbd3dc,#e08fa6','quartz clair':'#f6f8fb,#b9c4d6','cristal de roche':'#f6f8fb,#b9c4d6',selenite:'#ffffff,#e0d6d2',celestine:'#d6e8f7,#8fb4dc','flower agate':'#f3e4da,#cfae9c',chrysoprase:'#b5e3b0,#4ea06a','jaspe ocean':'#9fbf9f,#4f6f5a'};
    function col(n){return COL[N(n)]||'#ece8e5,#bcb5b0'}
    var GW='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l-2 6 5 12 5-12-2-6"/></svg>';
    var LOT='<svg width="34" height="24" viewBox="0 0 30 22" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M15 2c3 4 3 10 0 17-3-7-3-13 0-17zM15 19C9 18 5 13 4 8c5 0 9 4 11 11zm0 0c6-1 10-6 11-11-5 0-9 4-11 11z"/></svg>';
    var DIA='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l-2 6 5 12 5-12-2-6"/></svg>';
    var HRT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M12 20.5S3.5 15 3.5 9.5a4.5 4.5 0 0 1 8.5-2 4.5 4.5 0 0 1 8.5 2C20.5 15 12 20.5 12 20.5z"/></svg>';
    var CLU='<svg viewBox="0 0 40 34" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M20 3l5 7v17l-5 4-5-4V10zM15 10l-9 5v11l9 5M25 10l9 5v11l-9 5M20 3v28"/></svg>';
    var LO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.4-2.1"/></svg>',LC=LO.replace('M8 11V8a4 4 0 0 1 7.4-2.1','M8 11V8a4 4 0 0 1 8 0v3');
    function top(fn,t){var L=lk();return '<div class="plkrow cyrow"><button class="cyb" onclick="'+fn+'">'+t+'</button><button class="plk'+(L?' on':'')+'" aria-label="'+(L?'Déverrouiller la page':'Verrouiller la page')+'" onclick="cryLock()">'+(L?LC:LO)+'</button></div>'}
    function hdr(fn,t,ti,sb){return top(fn,t)+'<h1 class="c2h" style="font-size:'+Math.min(68,Math.floor(320/(ti.length*.56)))+'px">'+ti+'</h1><div class="c2r"><i></i>'+LOT+'<i></i></div><div class="c2s">'+sb+'</div>'}
    function im(c){return c.i?'<img src="'+E(c.i)+'" alt="">':'<span class="c2gm" style="background:linear-gradient(145deg,'+col(c.n)+')">'+GW+'</span>'}
    function foot(){return '<div class="c2r c2f"><i></i>'+LOT+'<i></i></div><div class="c2n"><div class="c2g'+(V===1?' on':'')+'" onclick="cry2Go(1)">'+DIA+'Ma collection</div><div class="c2g'+(V===5?' on':'')+'" onclick="cry2Go(5)">'+HRT+'Mes intentions</div></div>'}
    function sorted(cs){return cs.map(function(c,k){return k}).sort(function(a,b){var x=N(cs[a].n),y=N(cs[b].n);if(!x&&!y)return 0;if(!x)return 1;if(!y)return -1;return x.localeCompare(y,'fr')})}
    function chip(n,cs){var c=cs.filter(function(x){return N(x.n)===N(n)})[0];return '<span class="c2sh">'+(c&&c.i?'<img class="c2m" src="'+E(c.i)+'" alt="">':'<i class="c2m" style="background:linear-gradient(145deg,'+col(n)+')"></i>')+E(n)+'</span>'}
    function pgList(){
      var L=lk(),cs=C(),h='<div class="cr2">'+hdr('cry2Back()','← Dream board','Cristals','Équilibre • Harmonie • Abondance')+'<div class="c2grid">';
      sorted(cs).forEach(function(k){var c=cs[k];h+='<div class="c2g c2c" onclick="cryDet('+k+')"><span class="c2p">'+im(c)+'</span><span class="c2t"><b>'+(E(c.n)||'Sans nom')+'</b><em>'+E(String(c.t||'').split(',').slice(0,2).join(','))+'</em></span></div>'});
      if(!L)h+='<div class="c2g c2c c2add" onclick="cryAdd2()"><i>+</i>Ajouter un cristal</div>';
      h+='</div>';
      if(!cs.length)h+='<p class="c2e">'+(L?'Aucun cristal pour l’instant. Ouvre le cadenas pour en ajouter.':'Ta collection commence ici : ajoute ton premier cristal.')+'</p>';
      return h+'<div class="c2g c2pill" onclick="cry2Go(3)">'+CLU+'<span>Associations des cristals</span></div><div class="c2g c2pill" onclick="cry2Go(6)">'+LOT+'<span>Les 12 grandes familles de bienfaits</span></div>'+foot()+'</div>';
    }
    function pgAssoc(){
      var L=lk(),g=G()||[],cs=C(),h='<div class="cr2">'+hdr('cry2Go(1)','← Cristals','Associations','Un besoin • des pierres • une intention')+SRCH;
      g.forEach(function(a,i){
        h+='<div class="c2g c2a" data-q="'+qtxt(a,cs)+'"><div class="c2ah" onclick="cryAT(this)"><h3>'+E(a.n)+'</h3><span class="c2ed c2tg">+</span></div><div class="c2ab"><div class="c2sc">'+(a.s||[]).map(function(n){return chip(n,cs)}).join('')+'</div>'
          +(a.d?'<p>'+E(a.d)+'</p>':'')+(a.i?'<div class="c2q"><span>“</span>'+E(a.i)+'</div>':'')+(a.p?'<div class="c2pf"><b>Purifier</b>'+E(a.p)+'</div>':'')
          +(L?'':'<div class="c2mw"><button class="c2g c2mod" onclick="cryAF('+i+')">Modifier</button></div>')+'</div></div>';
      });
      h+='<p class="c2e" id="c2none" style="display:none">Aucune association trouvée. Tu peux en créer une avec le bouton du bas.</p>';
      if(!g.length)h+='<p class="c2e">'+(L?'Aucune association pour l’instant.':'Crée ta première association.')+'</p>';
      h+='<div class="c2g c2pill c2addb'+(L?' c2lkd':'')+'" onclick="cryAF(-1)"><span>'+(L?'Page verrouillée : ouvre le cadenas pour ajouter':'+ Ajouter une association')+'</span></div>';
      return h+'</div>';
    }
    function pgForm(){
      var g=G()||[],a=AI>=0&&g[AI]?g[AI]:{n:'',s:[],d:'',i:'',p:''},cs=C(),sel=(a.s||[]).map(N),
          nm=sorted(cs).map(function(k){return cs[k].n}).filter(Boolean),
          ex=(a.s||[]).filter(function(n){return !nm.some(function(x){return N(x)===N(n)})}).join(', ');
      var h='<div class="cr2">'+top('cry2Go(3)','← Associations')+'<h1 class="c2h c2h2">'+(AI>=0?'Modifier':'Nouvelle association')+'</h1><div class="c2fm">'
        +'<label>Besoin / titre</label><input id="c2t" value="'+E(a.n)+'" placeholder="Ex. Abondance en action">'
        +'<label>Pierres de ma collection</label><div class="c2sc">'+nm.map(function(n){return '<span class="c2ch'+(sel.indexOf(N(n))>=0?' on':'')+'" onclick="this.classList.toggle(\'on\')">'+E(n)+'</span>'}).join('')+'</div>'
        +'<label>Autres pierres (séparées par une virgule)</label><input id="c2e" value="'+E(ex)+'">'
        +'<label>Explication</label><textarea id="c2d" rows="3">'+E(a.d)+'</textarea>'
        +'<label>Intention</label><textarea id="c2i" rows="3">'+E(a.i)+'</textarea>'
        +'<label>Purification / conseils</label><textarea id="c2p" rows="3">'+E(a.p)+'</textarea></div>'
        +'<div class="c2bt"><button class="c2g" onclick="cryAS()">Enregistrer</button>'+(AI>=0?'<button class="c2g" onclick="cryAD(this)">Supprimer</button>':'')+'<button class="c2g" onclick="cry2Go(3)">Annuler</button></div></div>';
      return h;
    }
    function pgInt(){
      var cs=C(),h='<div class="cr2">'+hdr('cry2Back()','← Dream board','Mes intentions','Une pierre • une intention'),n=0;
      sorted(cs).forEach(function(k){var c=cs[k];if(!String(c.x||'').trim())return;n++;h+='<div class="c2g c2row" onclick="cryDet('+k+')"><span class="c2p">'+im(c)+'</span><span class="c2t"><b>'+(E(c.n)||'Sans nom')+'</b><i>'+E(c.x)+'</i></span></div>'});
      if(!n)h+='<p class="c2e">Écris les intentions dans la fiche d’un cristal : elles apparaîtront ici.</p>';
      return h+foot()+'</div>';
    }
    var A2=[
      {n:'Confiance en soi',s:['Agate cornaline','Citrine','Hypersthène'],d:'La cornaline donne du courage, la citrine de la lumière, l’hypersthène aide à rester calme sous pression.',i:'J’ai confiance en moi et j’ose avancer.',p:'Hypersthène : pas d’eau prolongée. Citrine : pas de soleil prolongé.'},
      {n:'Joie de vivre',s:['Jaspe océan','Chrysoprase','Quartz arc-en-ciel'],d:'Pour retrouver la légèreté et se réjouir des petites choses.',i:'Je choisis la joie, ici et maintenant.',p:'Rinçage rapide possible. Chrysoprase : pas de soleil prolongé. Quartz arc-en-ciel : fragile.'},
      {n:'Prospérité et chance',s:['Citrine','Chrysoprase','Agate verte rayée'],d:'Pour attirer l’abondance et rester ouverte aux belles opportunités.',i:'J’attire l’abondance, la chance et les belles opportunités.',p:'Fumée de sauge ou lune. Citrine et chrysoprase : pas de soleil prolongé.'},
      {n:'Communication douce',s:['Quartz bleu','Agate bleue rayée','Chrysocolle'],d:'Pour dire les choses avec calme et écouter avec ouverture.',i:'Je m’exprime avec clarté et douceur.',p:'Chrysocolle sans eau. Agate bleue : pas de soleil prolongé.'},
      {n:'Sérénité du soir',s:['Agate violette rayée','Agate bleue','Célestine','Améthyste'],d:'À poser sur la table de nuit pour clore la journée.',i:'Je dépose la journée, je m’endors en paix.',p:'Célestine sans eau. Agates et améthyste : pas de soleil prolongé.'},
      {n:'Énergie et motivation',s:['Agate cornaline','Apatite bleue','Citrine'],d:'Pour se lancer dans un projet ou retrouver de l’élan.',i:'J’ai l’énergie d’avancer, un pas après l’autre.',p:'Apatite sans eau. Cornaline : rinçage rapide possible.'},
      {n:'Cœur ouvert et tendresse',s:['Agate rose magenta','Quartz rose','Rhodochrosite','Chrysoprase'],d:'Pour se traiter avec douceur et accueillir l’amour.',i:'J’ouvre mon cœur avec tendresse.',p:'Rhodochrosite sans eau. Agate rose et quartz rose : pas de soleil prolongé.'},
      {n:'Nouveau départ',s:['Quartz arc-en-ciel','Cristal de roche','Flower agate'],d:'Pour commencer une nouvelle étape en douceur, l’esprit clair.',i:'Je commence une page nouvelle avec confiance.',p:'Rinçage rapide possible, fumée de sauge ou lune.'},
      {n:'Purification et recharge',s:['Sélénite','Cristal de roche','Quartz arc-en-ciel'],d:'La sélénite purifie et recharge les pierres posées dessus ; le cristal de roche amplifie.',i:'Je me purifie et je me recharge.',p:'Sélénite jamais dans l’eau : chiffon sec, fumée de sauge ou lune.'},
      {n:'Stabilité émotionnelle',s:['Hypersthène','Agate verte rayée','Agate noire rayée'],d:'Pour traverser les moments de stress ou de changement.',i:'Je reste stable et en paix.',p:'Hypersthène : pas d’eau prolongée. Agates : rinçage rapide possible.'},
      {n:'Créativité',s:['Agate cornaline','Agate violette','Quartz arc-en-ciel','Chrysocolle'],d:'Pour laisser venir les idées et oser créer.',i:'J’invite la créativité dans ma journée.',p:'Chrysocolle sans eau. Quartz arc-en-ciel : fragile.'}];
    try{if(!localStorage.getItem('ag-cr-assoc2')){var g0=G()||[];A2.forEach(function(a){if(!g0.some(function(x){return N(x.n)===N(a.n)})){a.id=nid();g0.push(a)}});sG(g0);localStorage.setItem('ag-cr-assoc2','1')}}catch(e){}
    var MAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>';
    var SRCH='<div class="c2g c2sr">'+MAG+'<input id="c2q" type="search" placeholder="Chercher : abondance, calme, amour…" oninput="cryAQ(this.value)"></div><div class="c2qs">'+['Abondance','Amour','Calme','Sommeil','Protection','Confiance','Énergie','Clarté','Joie','Intuition'].map(function(w){return '<span onclick="cryAQ2(this.textContent)">'+w+'</span>'}).join('')+'</div>';
    function qtxt(a,cs){var t=[a.n,(a.s||[]).join(' '),a.d,a.i,a.p];(a.s||[]).forEach(function(n){cs.forEach(function(c){if(N(c.n)===N(n))t.push(c.t)})});return N(t.join(' '))}
    window.cryAQ=function(v){var q=N(v).split(' ').filter(Boolean),n=0;[].forEach.call(document.querySelectorAll('.c2a'),function(el){var t=el.getAttribute('data-q')||'',ok=q.every(function(w){return t.indexOf(w)>=0});el.style.display=ok?'':'none';if(ok)n++});var z=document.getElementById('c2none');if(z)z.style.display=(q.length&&!n)?'':'none'};
    window.cryAQ2=function(w){var i=document.getElementById('c2q');if(i)i.value=w;window.cryAQ(w)};
    function decor(){
      [].forEach.call(document.querySelectorAll('.cry textarea.cyx'),function(t){
        var h=t.previousElementSibling;if(!h||String(h.className).indexOf('cyh')<0||h.querySelector('.c2plus'))return;
        var b=document.createElement('button');b.className='c2plus';b.type='button';b.setAttribute('aria-label','Agrandir');b.textContent='+';b.setAttribute('onclick','c2Big(this)');h.appendChild(b);
        var c=document.createElement('button');c.className='c2close';c.type='button';c.textContent='Fermer';c.setAttribute('onclick','c2Sm(this)');t.parentNode.insertBefore(c,t.nextSibling);
      });
    }
    window.c2Big=function(b){var h=b.parentNode,t=h.nextElementSibling;t.classList.add('c2big');h.classList.add('c2on');if(window.cryGrow)window.cryGrow(t)};
    window.c2Sm=function(b){var t=b.previousElementSibling,h=t.previousElementSibling;t.classList.remove('c2big');h.classList.remove('c2on');t.style.height='';if(window.cryGrow)window.cryGrow(t);h.scrollIntoView({behavior:'smooth',block:'start'})};
    var FAM=[["Protection énergétique", ["Éloigner symboliquement les énergies négatives", "Se sentir en sécurité", "Favoriser l’ancrage", "Se protéger des influences extérieures", "Renforcer ses limites personnelles"], ["Tourmaline noire", "Obsidienne", "Shungite", "Œil de tigre", "Œil de faucon"]], ["Abondance et prospérité", ["Attirer les opportunités", "Développer une mentalité d’abondance", "Encourager la réussite", "Favoriser l’ambition", "Cultiver la gratitude"], ["Citrine", "Pyrite", "Aventurine verte", "Jade", "Œil de tigre"]], ["Intuition et spiritualité", ["Développer son intuition", "Approfondir sa méditation", "Favoriser l’introspection", "Se connecter à son monde intérieur", "Explorer sa spiritualité"], ["Améthyste", "Labradorite", "Pierre de lune", "Apatite bleue", "Lapis-lazuli"]], ["Amour et douceur", ["Amour de soi", "Compassion", "Pardon", "Tendresse", "Relations harmonieuses", "Ouverture du cœur"], ["Quartz rose", "Rhodonite", "Kunzite", "Opale rose"]], ["Énergie et vitalité", ["Motivation", "Courage", "Enthousiasme", "Créativité", "Dynamisme", "Volonté d’agir"], ["Cornaline", "Jaspe rouge", "Pierre de soleil", "Grenat"]], ["Communication et expression", ["S’exprimer librement", "Communiquer avec douceur", "Développer son authenticité", "Oser dire sa vérité", "Favoriser l’écoute"], ["Aigue-marine", "Amazonite", "Agate bleue", "Calcédoine bleue"]], ["Sérénité et paix intérieure", ["Calme intérieur", "Lâcher-prise", "Patience", "Acceptation", "Réduction symbolique du stress", "Équilibre émotionnel"], ["Améthyste", "Lépidolite", "Howlite", "Angélite"]], ["Transformation et renouveau", ["Accueillir les changements", "Se libérer des anciens schémas", "Commencer un nouveau cycle", "Développer sa résilience", "Favoriser l’évolution personnelle"], ["Malachite", "Labradorite", "Chrysocolle", "Fluorite"]], ["Clarté mentale et concentration", ["Clarifier ses pensées", "Prendre des décisions", "Développer sa concentration", "Organiser ses idées", "Favoriser l’apprentissage"], ["Cristal de roche", "Fluorite", "Sodalite", "Apatite bleue"]], ["Ancrage et connexion à la Terre", ["Se sentir enracinée", "Cultiver la stabilité", "Vivre davantage dans le moment présent", "Renforcer son sentiment de sécurité", "Se connecter à la nature"], ["Septaria", "Jaspe paysage", "Agate mousse", "Quartz fumé"]], ["Confiance et pouvoir personnel", ["Estime de soi", "Détermination", "Courage", "Autonomie", "Affirmation de soi", "Dépasser ses peurs"], ["Œil de tigre", "Onyx noir", "Grenat", "Citrine"]], ["Féminin sacré et cycles", ["Connexion à son intuition", "Accueil de ses émotions", "Douceur envers soi-même", "Créativité", "Acceptation des transformations de la vie"], ["Pierre de lune", "Opale", "Labradorite", "Pierre de soleil"]]];
    function fchip(n,cs){var k=-1;cs.forEach(function(c,i){if(k<0&&N(c.n)===N(n))k=i});var c=k>=0?cs[k]:null;return '<span class="c2sh"'+(k>=0?' onclick="cryDet('+k+')"':'')+'>'+(c&&c.i?'<img class="c2m" src="'+E(c.i)+'" alt="">':'<i class="c2m" style="background:linear-gradient(145deg,'+col(n)+')"></i>')+E(n)+'</span>'}
    function pgFam(){
      var cs=C(),h='<div class="cr2">'+top('cry2Go(1)','← Cristals')+'<h1 class="c2h c2h2">Les 12 grandes familles de bienfaits</h1><div class="c2r"><i></i>'+LOT+'<i></i></div><div class="c2s">Des pierres pour chaque besoin</div>';
      FAM.forEach(function(f,i){h+='<div class="c2g c2fam"><div class="c2fh"><span class="c2nb">'+(i+1)+'</span><h3>'+E(f[0])+'</h3></div><ul>'+f[1].map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul><div class="c2fl">Pierres</div><div class="c2sc">'+f[2].map(function(n){return fchip(n,cs)}).join('')+'</div></div>'});
      return h+'<p class="c2e">Informations traditionnelles, non médicales. Touche une pierre de ta collection pour ouvrir sa fiche.</p></div>';
    }
    window.cryAT=function(el){var c=el.parentNode,o=c.classList.toggle('c2open');var t=el.querySelector('.c2tg');if(t)t.textContent=o?'−':'+'};
    var _dt=window.cryDet,_bk=window.cryBack,_ad=window.cryAdd;
    window.cryOpen=function(){V=1;render();window.scrollTo(0,0)};
    window.cryList=function(){V=1;_bk()};
    window.cryDet=function(k){V=0;_dt(k)};
    window.cryAdd2=function(){if(lk())return;V=0;_ad()};
    window.cry2Back=function(){V=0;render();window.scrollTo(0,0)};
    window.cry2Go=function(v){V=v;AR=0;render();window.scrollTo(0,0)};
    window.cryAF=function(i){if(lk())return;AI=i;AR=0;V=4;render();window.scrollTo(0,0)};
    window.cryAS=function(){
      if(lk())return;var $=function(i){return document.getElementById(i)},t=$('c2t').value.trim();
      if(!t){$('c2t').focus();return}
      var s=[].map.call(document.querySelectorAll('.c2ch.on'),function(x){return x.textContent}).concat($('c2e').value.split(',').map(function(x){return x.trim()}).filter(Boolean)),
          a={id:nid(),n:t,s:s,d:$('c2d').value.trim(),i:$('c2i').value.trim(),p:$('c2p').value.trim()},g=G()||[];
      if(AI>=0&&g[AI]){a.id=g[AI].id;g[AI]=a}else g.push(a);
      sG(g);V=3;AR=0;render();window.scrollTo(0,0);
    };
    window.cryAD=function(b){
      if(lk())return;if(!AR){AR=1;b.textContent='Appuie encore pour confirmer';return}
      var g=G()||[];if(AI>=0)g.splice(AI,1);sG(g);AR=0;V=3;render();window.scrollTo(0,0);
    };
    var _v=visionPage;
    visionPage=function(){
      if(isPast())return _v.apply(this,arguments);
      if(V===1)return pgList();if(V===3)return pgAssoc();if(V===4)return pgForm();if(V===5)return pgInt();if(V===6)return pgFam();
      return _v.apply(this,arguments);
    };
    var _r=render;
    render=function(){
      if(V&&!(TABS[cur]==='Dream board'&&dk===null&&wk===null&&mo===null&&ya===null))V=0;
      var r=_r.apply(this,arguments);
      [].forEach.call(document.querySelectorAll('.cyb'),function(b){if(b.textContent==='← Mes cristaux')b.textContent='← Cristals'});
      decor();
      return r;
    };
    if(typeof swipeNav!=='undefined'){var _s=swipeNav;swipeNav=function(){if(V)return;return _s.apply(this,arguments)}}
    var SH='linear-gradient(180deg,rgba(255,255,255,.9),rgba(255,255,255,.3) 45%,rgba(185,180,177,.22))',SD='linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 50%,rgba(0,0,0,.28))',
        SB='0 4px 9px rgba(110,100,98,.25),inset 0 2px 2px #fff,inset 0 -5px 8px rgba(170,165,162,.3)';
    var st=document.createElement('style');
    st.textContent='#view.dmv:has(.cr2){background:#f2f0ee!important}'
     +'.cry{--cyg:linear-gradient(180deg,#fff,#f4f3f2 60%,#e8e6e4) padding-box,linear-gradient(135deg,#fff,#d9d8d6 50%,#c6c5c3) border-box}.cyb{color:#7a706d}.cyh{color:#3d3533}.cydl,.cye{color:#8a7f7b}'
     +'.cr2{max-width:520px;margin:0 auto;padding:8px 12px 18px;border:1.5px solid rgba(170,160,156,.6);border-radius:30px;position:relative;overflow:hidden;color:#2a2323;font-family:Cormorant Garamond,Georgia,serif;'
     +'background:radial-gradient(ellipse at 100% 100%,rgba(196,190,187,.5),transparent 45%),radial-gradient(ellipse at 100% 36%,rgba(205,200,197,.35),transparent 26%),linear-gradient(112deg,transparent 30%,rgba(255,255,255,.95) 38%,transparent 47%),linear-gradient(128deg,transparent 58%,rgba(210,205,202,.45) 64%,transparent 72%),linear-gradient(135deg,#fefefd,#f6f4f2 60%,#ebe7e4)}'
     +'.cr2 .cyrow{padding:0 2px}.cr2 .cyb{font:500 19px Cormorant Garamond,Georgia,serif;color:#2a2323}'
     +'.c2h{font:400 68px/1.15 Great Vibes,Allura,cursive;text-align:center;margin:12px 0 2px;color:#2a2323}.c2h2{font-size:40px;margin:10px 0 6px}'
     +'.c2r{display:flex;align-items:center;gap:10px;margin:4px 30px 8px;color:#a39089}.c2r i{flex:1;height:1px;background:#a39089;opacity:.75}.c2f{margin-top:16px}'
     +'.c2s{text-align:center;letter-spacing:.16em;font-size:11px;color:#756d6a;text-transform:uppercase;margin-bottom:14px}'
     +'.c2g{background:'+SH+',linear-gradient(160deg,rgba(255,255,255,.72),rgba(255,255,255,.38));border:1px solid rgba(255,255,255,.95);box-shadow:0 10px 22px rgba(110,100,98,.25),inset 0 2px 2px #fff,inset 0 -12px 18px rgba(170,165,162,.3),inset 0 0 0 1px rgba(255,255,255,.6);cursor:pointer;-webkit-tap-highlight-color:transparent;font:inherit;color:inherit}.c2g:active{transform:translateY(1px)}'
     +'.c2grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}'
     +'.c2c{display:flex;align-items:center;gap:8px;padding:8px;border-radius:22px;min-height:76px}'
     +'.c2p{flex:none;width:52px;height:52px;border-radius:30%;overflow:hidden;display:grid;place-items:center;box-shadow:0 5px 10px rgba(60,40,40,.3),inset 0 0 0 1px rgba(255,255,255,.5)}.c2p img{width:100%;height:100%;object-fit:cover;display:block}'
     +'.c2gm{display:grid;place-items:center;width:100%;height:100%}.c2gm svg{width:55%;opacity:.9}'
     +'.c2t{min-width:0;flex:1}.c2t b{display:block;font-size:16px;line-height:1.05;font-weight:600}.c2t em{display:block;font-size:13px;line-height:1.12;color:#756d6a;margin-top:3px;font-style:italic}'
     +'.c2add{flex-direction:column;justify-content:center;color:#756d6a;font-size:14px;text-align:center}.c2add i{font:300 30px Georgia,serif;font-style:normal;line-height:1}'
     +'.c2pill{display:flex;align-items:center;gap:12px;margin:16px auto 6px;padding:12px 16px;border-radius:44px;width:92%;box-sizing:border-box}.c2pill span{flex:1;text-align:center;font:italic 500 22px/1.1 Cormorant Garamond,Georgia,serif}.c2pill svg{width:36px;flex:none;color:#8a6f6a}.c2addb{margin-top:10px}.c2lkd{opacity:.75}.c2lkd span{font-size:17px}'
     +'.c2n{display:flex;gap:8px;margin-top:6px}.c2n .c2g{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;padding:12px 4px;border-radius:30px;font-size:16px;white-space:nowrap}.c2n svg{width:20px;height:20px;flex:none;color:#8a6f6a}'
     +'.c2n .on{background:'+SD+',linear-gradient(160deg,#4d4747,#1f1b1b);color:#fff;box-shadow:0 5px 10px rgba(0,0,0,.3),inset 0 2px 2px rgba(255,255,255,.35),inset 0 -7px 10px rgba(0,0,0,.4)}.c2n .on svg{color:#fff}'
     +'.c2e{text-align:center;font-style:italic;font-size:16px;color:#756d6a;margin:12px}'
     +'.c2a{padding:16px 16px 14px;border-radius:26px;margin-bottom:12px}.c2ah{display:flex;justify-content:space-between;align-items:center;gap:8px}.c2ah h3{font-size:25px;line-height:1.1;margin:0;font-weight:600}'
     +'.c2ed{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:13px;color:#756d6a;background:'+SH+',#fff8;box-shadow:'+SB+'}'
     +'.c2sc{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 6px}.c2sh,.c2ch{display:inline-flex;align-items:center;gap:6px;padding:3px 11px 3px 4px;border-radius:20px;font-size:15px;background:'+SH+',#fff9;border:1px solid rgba(175,165,160,.35);box-shadow:'+SB+'}'
     +'.c2m{display:block;width:22px;height:22px;border-radius:50%;object-fit:cover;box-shadow:inset 0 0 0 1px rgba(255,255,255,.6),0 1px 3px rgba(0,0,0,.25)}'
     +'.c2a p{font-size:16.5px;color:#4d4543;margin:6px 0 0}'
     +'.c2q{position:relative;margin-top:10px;padding:12px 14px 12px 36px;border-radius:18px;background:linear-gradient(180deg,rgba(225,221,218,.55),rgba(246,244,242,.6));box-shadow:inset 0 2px 5px rgba(110,100,98,.22),inset 0 -1px 1px #fff;font-style:italic;font-size:17px;line-height:1.3;color:#3d3533}.c2q span{position:absolute;left:11px;top:2px;font:400 40px/1.1 Great Vibes,cursive;color:#a39089;font-style:normal}'
     +'.c2pf{margin-top:10px;font-size:15px;color:#756d6a;line-height:1.3}.c2pf b{display:block;font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#a39089;margin-bottom:2px}'
     +'.c2row{display:flex;align-items:center;gap:12px;padding:10px;border-radius:20px;margin-bottom:8px}.c2row .c2t i{display:block;font-size:16px;line-height:1.25;color:#5c4845;white-space:pre-line;margin-top:2px}'
     +'.c2fm label{display:block;margin:12px 0 4px;font-size:13px;letter-spacing:.18em;text-transform:uppercase;color:#a39089;font-weight:600}'
     +'.c2fm input,.c2fm textarea{width:100%;box-sizing:border-box;padding:11px 14px;border-radius:16px;border:1px solid rgba(175,165,160,.5);background:rgba(255,255,255,.75);font:inherit;font-size:18px;color:inherit}.c2fm textarea{min-height:64px;resize:vertical}'
     +'.c2ch{cursor:pointer;padding:6px 12px}.c2ch.on{background:'+SD+',linear-gradient(160deg,#4d4747,#1f1b1b);color:#fff}'
     +'.c2bt{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:18px}.c2bt button{padding:10px 20px;border-radius:30px;font-size:16px}'
     +'.c2sr{display:flex;align-items:center;gap:10px;padding:10px 16px;border-radius:30px;margin-bottom:10px;cursor:text}.c2sr svg{width:22px;height:22px;flex:none;color:#8a6f6a}.c2sr input{flex:1;min-width:0;border:0;background:transparent;font:inherit;font-size:18px;color:inherit;outline:none;-webkit-appearance:none}'
     +'.c2qs{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.c2qs span{padding:4px 12px;border-radius:20px;font-size:14px;cursor:pointer;background:'+SH+',#fff9;border:1px solid rgba(175,165,160,.35);box-shadow:'+SB+'}'
     +'.cry .cyx{max-height:9.5em;overflow:auto}.cry .cyx.c2big{max-height:none;min-height:55vh;overflow:hidden}.cry .cyh{display:flex;align-items:center;justify-content:space-between}'
     +'.c2plus{flex:none;width:32px;height:32px;padding:0;border-radius:50%;border:1px solid rgba(175,165,160,.5);background:'+SH+',#fff8;box-shadow:'+SB+';font:400 22px/1 Georgia,serif;color:#756d6a;cursor:pointer}.cyh.c2on .c2plus{display:none}'
     +'.c2close{display:none;margin:12px auto 0;padding:10px 26px;border-radius:30px;border:1px solid rgba(175,165,160,.55);background:'+SH+',#fff8;box-shadow:'+SB+';font:500 17px Cormorant Garamond,Georgia,serif;color:#2a2323;cursor:pointer}.c2big+.c2close{display:block}'
     +'.c2pill+.c2pill{margin-top:10px}.c2fam{padding:16px 16px 14px;border-radius:26px;margin-bottom:12px;cursor:default}.c2fh{display:flex;align-items:center;gap:12px}.c2fam h3{margin:0;font-size:23px;line-height:1.1;font-weight:600}'
     +'.c2nb{flex:none;width:38px;height:38px;border-radius:50%;display:grid;place-items:center;color:#fff;font:600 19px Cormorant Garamond,Georgia,serif;background:'+SD+',linear-gradient(160deg,#4d4747,#1f1b1b);box-shadow:0 5px 10px rgba(0,0,0,.3),inset 0 2px 2px rgba(255,255,255,.35),inset 0 -6px 8px rgba(0,0,0,.4)}'
     +'.c2fam ul{list-style:none;margin:10px 0 4px;padding:0}.c2fam li{position:relative;padding-left:20px;font-size:17px;line-height:1.35;color:#4d4543;margin:3px 0}.c2fam li:before{content:"";position:absolute;left:3px;top:.62em;width:7px;height:7px;transform:rotate(45deg);background:linear-gradient(135deg,#d9d4d0,#a39089);box-shadow:0 1px 2px rgba(0,0,0,.25)}'
     +'.c2fl{font-size:11.5px;letter-spacing:.2em;text-transform:uppercase;color:#a39089;margin:10px 0 0;font-weight:600}'
     +'.c2a{padding:12px 16px;margin-bottom:10px}.c2a.c2open{padding-bottom:14px}.c2ah h3{font-size:22px}.c2ab{display:none}.c2open .c2ab{display:block}.c2tg{width:32px;height:32px;font:400 22px/1 Georgia,serif;padding-bottom:2px;box-sizing:border-box}.c2mw{margin-top:12px;text-align:center}.c2mod{padding:9px 24px;border-radius:30px;font-size:16px}';
    document.head.appendChild(st);
    try{render()}catch(e){}
  }catch(e){console.warn('app-crystals2.js ignoré :',e)}
})();
