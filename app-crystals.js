/* v106 : cristaux. Medaillon sur le Dream board -> page "Mes cristaux" (photo, nom, mots, description, bienfaits, purification, intentions).
   Donnees : cle 'ag-crystals' ({c:[{id,n,t,d,b,p,x,a,i}]}), photo = reference idb:<id> (IndexedDB 'agenda-photos'), incluse dans la sauvegarde (apercu des photos).
   Cadenas du Dream board ferme : la page se lit mais ne se modifie plus. Charge apres app-dream.js. Tout est dans un try/catch. */
(function(){
  try{
    if(typeof visionPage==='undefined'||typeof isPast==='undefined')return;
    var K='ag-crystals',CV=0,CI=0,AR=0,DBP=null;
    function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
    function E(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
    function load(){try{var o=JSON.parse(localStorage.getItem(K));if(o&&o.c)return o}catch(e){}return{c:[]}}
    var CR=load();
    function save(){try{localStorage.setItem(K,JSON.stringify(CR))}catch(e){alert('Espace plein : impossible d’enregistrer.')}}
    function lk(){try{return !!(JSON.parse(localStorage.getItem('ag-plk'))||{}).dream}catch(e){return false}}
    function db(){
      if(DBP)return DBP;
      DBP=new Promise(function(res,rej){
        var r=indexedDB.open('agenda-photos',1);
        r.onupgradeneeded=function(){var d=r.result;if(!d.objectStoreNames.contains('full'))d.createObjectStore('full');if(!d.objectStoreNames.contains('thumb'))d.createObjectStore('thumb')};
        r.onsuccess=function(){res(r.result)};r.onerror=function(){rej(r.error)};
      });
      return DBP;
    }
    function put(st,id,b){return db().then(function(d){return new Promise(function(res,rej){var t=d.transaction(st,'readwrite');t.objectStore(st).put(b,id);t.oncomplete=function(){res()};t.onerror=t.onabort=function(){rej(t.error)}})})}
    function rmRef(ref){if(!ref||ref.indexOf('idb:')!==0)return;var id=ref.slice(4);db().then(function(d){var t=d.transaction(['full','thumb'],'readwrite');t.objectStore('full').delete(id);t.objectStore('thumb').delete(id)}).catch(function(){})}
    function thumb(f){
      var p=window.createImageBitmap?createImageBitmap(f,{imageOrientation:'from-image'}):Promise.reject();
      return p.then(function(b){
        var s=Math.min(1,1000/Math.max(b.width,b.height)),c=document.createElement('canvas');
        c.width=Math.max(1,Math.round(b.width*s));c.height=Math.max(1,Math.round(b.height*s));
        c.getContext('2d').drawImage(b,0,0,c.width,c.height);try{b.close()}catch(e){}
        return new Promise(function(r){c.toBlob(function(x){r(x||f)},'image/jpeg',0.82)});
      }).catch(function(){return f});
    }
    var GEM='<svg viewBox="0 0 24 24" fill="none" stroke="#895a64" stroke-width="1" stroke-linejoin="round"><path d="M12 3l5 4-1 11-4 3-4-3L7 7z"/><path d="M12 3v18M7 7h10"/></svg>';
    var SEC=[['d','Description','Pierre, couleur, origine…'],['b','Bienfaits','Ce que ce cristal m’apporte…'],['p','Purification','Comment je le purifie et le recharge…'],['x','Intentions','Mes intentions avec ce cristal…'],['a','Belles associations','Les cristaux qui s’accordent bien avec lui…']];
    function chips(c){var a=String(c.t||'').split(',').map(function(x){return x.trim()}).filter(Boolean);return a.length?'<div class="cych">'+a.map(function(x){return '<span>'+E(x)+'</span>'}).join('')+'</div>':''}
    function img(c){return c.i?'<img src="'+E(c.i)+'" alt="">':GEM}
    var LO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.4-2.1"/></svg>',LC=LO.replace('M8 11V8a4 4 0 0 1 7.4-2.1','M8 11V8a4 4 0 0 1 8 0v3');
    var ST='<svg class="cys" viewBox="0 0 24 24"><path fill="#cdb892" d="M12 1C12.6 7 16 11.4 23 12 16 12.6 12.6 17 12 23 11.4 17 8 12.6 1 12 8 11.4 11.4 7 12 1Z"/></svg>';
    function top(fn,t){var L=lk();return '<div class="plkrow cyrow"><button class="cyb" onclick="'+fn+'">'+t+'</button><button class="plk'+(L?' on':'')+'" aria-label="'+(L?'Déverrouiller la page':'Verrouiller la page')+'" onclick="cryLock()">'+(L?LC:LO)+'</button></div>'}
    function page(){
      var L=lk(),ro=L?' readonly':'',h='<div class="cry'+(L?' cylk':'')+'">',c=CR.c[CI];
      if(CV===2&&!c)CV=1;
      if(CV===1){
        h+=top('cryBack()','← Dream board')+'<h1 class="cyt">Mes cristaux</h1>'+(CR.c.length?'':'<p class="cye">'+(L?'Aucun cristal pour l’instant. Ouvre le cadenas pour en ajouter.':'Ta collection commence ici : ajoute ton premier cristal.')+'</p>')+'<div class="cyg">';
        CR.c.forEach(function(x,k){h+='<button class="cyc" onclick="cryDet('+k+')"><div class="cyp">'+img(x)+'</div><div class="cyn">'+(E(x.n)||'Sans nom')+'</div>'+chips(x)+'</button>'});
        if(!L)h+='<button class="cya" onclick="cryAdd()"><i>+</i>Ajouter un cristal</button>';
        return h+'</div></div>';
      }
      h+=top('cryList()','← Mes cristaux');
      h+='<label class="cyp cyph">'+img(c)+(L?'':'<span class="cycam">'+(c.i?'Changer la photo':'Ajouter une photo')+'</span><input type="file" accept="image/*" hidden onchange="cryPic(this)">')+'</label>';
      h+='<input class="cyf cynm" value="'+E(c.n)+'" placeholder="Nom du cristal" data-k="n"'+ro+' oninput="cryF(\'n\',this.value)" onchange="cryAuto()">';
      if(!L&&!c.n)h+='<p class="cye cyhint">Écris le nom d’un cristal (ex. Améthyste) : les infos se remplissent toutes seules, puis tu peux tout modifier. Informations traditionnelles, non médicales.</p>';
      h+='<input class="cyf cyw" value="'+E(c.t)+'" placeholder="Amour, Calme…" data-k="t"'+ro+' oninput="cryF(\'t\',this.value)">';
      SEC.forEach(function(s){h+='<h3 class="cyh">'+s[1]+'</h3><textarea class="cyf cyx" rows="2" data-k="'+s[0]+'" placeholder="'+s[2]+'"'+ro+' oninput="cryF(\''+s[0]+'\',this.value);cryGrow(this)">'+E(c[s[0]])+'</textarea>'});
      if(!L)h+='<button class="cydl" onclick="cryDel(this)">Supprimer ce cristal</button>';
      return h+'</div>';
    }
    var KB=[
      ["quartz rose|rose quartz","Amour, Douceur, Apaisement","Quartz rose pâle, translucide ou laiteux. Pierre du cœur, associée à la tendresse et à l’amour de soi.","Traditionnellement associé à l’amour de soi, à la douceur envers soi et les autres, et à l’apaisement des émotions.","Eau tiède, lumière douce de la lune. Éviter le plein soleil prolongé : la couleur peut pâlir.","Je m’accueille avec douceur. J’ouvre mon cœur à l’amour.","Améthyste, Quartz clair, Pierre de lune"],
      ["amethyste|ametrine","Calme, Intuition, Sommeil","Quartz violet, du lilas au pourpre profond. Pierre de la spiritualité et de la sérénité.","Associée au calme mental, à l’intuition, à la méditation et à un sommeil paisible.","Eau tiède ou fumée de sauge. Éviter le soleil direct, qui peut la décolorer.","Je choisis la paix intérieure. Je fais confiance à mon intuition.","Quartz rose, Quartz clair, Sélénite"],
      ["citrine","Joie, Confiance, Abondance","Quartz jaune doré, chaleureux et lumineux. Pierre du soleil et de la prospérité.","Associée à l’optimisme, à l’énergie, à la confiance en soi et à l’abondance.","Eau tiède ou fumée de sauge. Selon la tradition, elle se purifie d’elle-même et demande peu d’entretien.","J’attire l’abondance. Je rayonne de confiance.","Cornaline, Œil de tigre, Quartz clair"],
      ["quartz clair|cristal de roche|quartz|quartz blanc","Clarté, Amplification, Énergie","Quartz incolore et transparent, la « pierre maîtresse » de la lithothérapie.","Traditionnellement associé à la clarté d’esprit et à l’amplification des intentions et des autres pierres.","Eau claire (rincer vite), fumée de sauge, lumière du soleil ou de la lune.","Mon esprit est clair. Mes intentions sont limpides.","Toutes les pierres : il amplifie leurs effets"],
      ["obsidienne|obsidienne noire","Protection, Ancrage, Vérité","Verre volcanique noir et brillant, formé par le refroidissement rapide de la lave.","Associée à la protection, à l’ancrage et à la lucidité face à soi-même.","Eau claire ou fumée de sauge. Fragile : éviter les chocs.","Je suis protégée et ancrée. Je regarde la vérité avec douceur.","Tourmaline noire, Quartz fumé, Œil de tigre"],
      ["tourmaline noire|tourmaline","Protection, Ancrage, Bouclier","Cristal noir strié, très utilisé pour la protection.","Associée à la protection énergétique et à l’ancrage, pour se sentir en sécurité.","Eau claire ou fumée de sauge.","Je suis en sécurité. Je laisse ce qui ne m’appartient pas.","Obsidienne, Quartz fumé, Hématite"],
      ["oeil de tigre","Courage, Confiance, Détermination","Pierre dorée et brune à reflets chatoyants, comme l’œil d’un félin.","Associée au courage, à la confiance en soi et à la détermination.","Fumée de sauge ou lumière de la lune.","J’avance avec courage et confiance.","Citrine, Cornaline, Obsidienne"],
      ["labradorite","Intuition, Transformation, Magie","Pierre grise à reflets bleus, verts ou dorés (labradorescence).","Associée à l’intuition, à la transformation et à la protection de son énergie.","Fumée de sauge ou lumière de la lune. Éviter l’eau prolongée.","J’accueille le changement. J’écoute ma voix intérieure.","Pierre de lune, Améthyste, Quartz clair"],
      ["pierre de lune|moonstone","Féminin, Cycles, Intuition","Pierre laiteuse aux reflets nacrés bleutés.","Associée aux cycles, à la féminité, à l’intuition et à l’apaisement émotionnel.","Lumière de la pleine lune ou fumée de sauge. Éviter l’eau prolongée.","Je suis mes cycles avec confiance.","Quartz rose, Labradorite, Améthyste"],
      ["aventurine verte|aventurine","Chance, Croissance, Sérénité","Quartz vert translucide, parfois pailleté.","Associée à la chance, à l’optimisme, au renouveau et à la croissance.","Eau tiède, fumée de sauge ou lumière de la lune.","Je suis ouverte aux belles opportunités.","Citrine, Quartz rose, Jade"],
      ["lapis lazuli|lapis","Vérité, Expression, Sagesse","Pierre bleu profond veinée d’or (pyrite).","Associée à l’expression de soi, à la vérité et à la sagesse intérieure.","Pas d’eau (pierre poreuse qui s’abîme). Fumée de sauge ou lumière de la lune.","J’exprime ma vérité avec clarté.","Sodalite, Améthyste, Quartz clair"],
      ["cornaline","Énergie, Créativité, Vitalité","Agate orange à rouge, chaude et vive.","Associée à la vitalité, à la créativité et à la motivation.","Eau claire, fumée de sauge ou soleil doux.","Je passe à l’action avec joie.","Citrine, Œil de tigre, Jaspe rouge"],
      ["malachite","Transformation, Cœur, Protection","Pierre verte aux anneaux concentriques.","Associée à la transformation, aux émotions profondes et à la protection.","Jamais dans l’eau (elle contient du cuivre et se dégrade). Fumée de sauge ou lumière de la lune.","J’ose me transformer.","Quartz rose, Aventurine verte, Jade"],
      ["jade","Harmonie, Chance, Sérénité","Pierre verte douce et lisse, très appréciée en Asie.","Associée à l’harmonie, à la chance et à l’équilibre.","Eau tiède ou lumière de la lune.","Je suis en harmonie avec ma vie.","Aventurine verte, Quartz rose, Malachite"],
      ["fluorite","Concentration, Clarté, Équilibre","Cristal translucide vert, violet ou bleu, souvent rayé de plusieurs couleurs.","Associée à la concentration, à la clarté mentale et à l’organisation.","Fumée de sauge ou lumière de la lune. Éviter l’eau prolongée et le soleil.","Mon esprit est clair et organisé.","Quartz clair, Améthyste, Sodalite"],
      ["selenite","Pureté, Paix, Purification","Cristal blanc nacré, doux, fait de gypse.","Associée à la paix, à la clarté et à la purification des autres cristaux.","Jamais d’eau : elle se dissout. Chiffon sec ou fumée de sauge. Elle sert à purifier les autres pierres.","Je me sens légère et en paix.","Toutes les pierres : on les pose dessus pour les recharger"],
      ["amazonite","Sérénité, Communication, Équilibre","Pierre vert turquoise douce, parfois veinée de blanc.","Associée à la sérénité, à l’équilibre émotionnel et à la communication.","Fumée de sauge ou lumière de la lune. Éviter l’eau prolongée.","Je communique avec calme et honnêteté.","Quartz rose, Jade, Lapis-lazuli"],
      ["hematite","Ancrage, Concentration, Force","Pierre gris métallique, lourde et brillante.","Associée à l’ancrage, à la concentration et à la force tranquille.","Pas d’eau (elle peut rouiller). Fumée de sauge ou lumière de la lune.","Je suis ancrée et solide.","Tourmaline noire, Obsidienne, Pyrite"],
      ["pyrite","Abondance, Confiance, Action","Cristal métallique doré, surnommé « l’or des fous ».","Associée à l’abondance, à la confiance en soi et à l’action.","Pas d’eau (elle peut s’oxyder). Fumée de sauge ou lumière de la lune.","Je crois en ma réussite.","Citrine, Œil de tigre, Hématite"],
      ["oeil de faucon|oeil de faucon bleu|hawk eye|oeil de tigre bleu","Calme, Clarté, Vision","Variété bleu-gris de l’œil de tigre, aux reflets chatoyants dorés et bleutés.","Associée au calme, à la clarté de vision et à la prise de recul.","Fumée de sauge ou lumière de la lune. Éviter l’eau prolongée.","Je prends du recul et je vois clair.","Œil de tigre, Labradorite, Lapis-lazuli"],
      ["rhodochrosite|rhodonite","Tendresse, Compassion, Réconfort","Pierre rose à rouge aux motifs blancs ou crème, souvent en anneaux ou en fleurs.","Associée à la tendresse envers soi, à la compassion et au réconfort émotionnel.","Pas d’eau (pierre tendre et fragile). Fumée de sauge ou lumière douce de la lune.","Je me réconforte avec tendresse.","Quartz rose, Malachite, Jade"],
      ["chrysocolle|chrysocolle malachite","Communication, Calme, Douceur","Pierre bleu-vert (cuivre), souvent brute, parfois mêlée de malachite.","Associée à la communication douce, au calme intérieur et à l’expression de soi.","Pas d’eau (fragile, elle contient du cuivre). Fumée de sauge ou lumière de la lune.","J’exprime ce que je ressens avec douceur.","Amazonite, Quartz rose, Malachite"],
      ["apatite bleue|apatite","Motivation, Clarté, Expression","Pierre bleu profond à turquoise, brillante une fois polie.","Associée à la motivation, à la clarté d’esprit et à l’expression créative.","Fumée de sauge ou lumière de la lune. Éviter l’eau prolongée (pierre assez tendre).","Je vois mes objectifs clairement et j’avance.","Lapis-lazuli, Quartz clair, Fluorite"],
      ["septaria|septarian|pierre dragon","Ancrage, Patience, Stabilité","Nodule d’argile aux fissures remplies de calcite jaune : le motif évoque des écailles de dragon.","Associée à l’ancrage, à la patience et à la stabilité.","Pas d’eau (elle se dégrade). Fumée de sauge ou lumière de la lune.","Je suis stable et patiente.","Hématite, Obsidienne, Citrine"],
      ["agate mousse","Nature, Croissance, Calme","Agate translucide aux inclusions vertes en forme de mousse ou de fougère.","Associée à la nature, à la croissance, à la stabilité et au calme.","Eau claire, fumée de sauge ou lumière de la lune.","Je grandis à mon rythme, enracinée dans la nature.","Aventurine verte, Jade, Quartz clair"],
      ["agate noire|onyx|onyx noir","Protection, Force, Ancrage","Agate noire opaque, lisse et brillante une fois polie (souvent vendue sous le nom d’onyx).","Associée à la protection, à la force intérieure et à l’ancrage.","Eau claire ou fumée de sauge.","Je suis forte et protégée.","Obsidienne, Tourmaline noire, Hématite"],
      ["celestine|celestite","Sérénité, Douceur, Communication","Cristal bleu pâle, doux et translucide, souvent en amas. Pierre de la sérénité et du ciel.","Associée à la paix intérieure, à la douceur et à une communication apaisée.","Pas d’eau (cristal fragile). Fumée de sauge ou lumière de la lune. Éviter le soleil, qui peut la décolorer.","Je respire la paix. Je m’exprime avec douceur.","Sélénite, Quartz clair, Pierre de lune"],
      ["flower agate|agate fleur|agate fleurie|agate flower","Renouveau, Joie, Douceur","Agate translucide aux inclusions blanches ou crème qui évoquent des fleurs en éclosion. Souvent originaire de Madagascar.","Associée au renouveau, à la joie de vivre, à la patience et à la douceur envers soi.","Eau claire, fumée de sauge ou lumière de la lune.","Je fleuris à mon rythme.","Quartz rose, Agate mousse, Aventurine verte"],
      ["agate rubanee|banded agate|agate botswana|botswana agate","Équilibre, Stabilité, Harmonie","Agate aux fines bandes concentriques brunes, ocre et mauves, parfois avec des « yeux ». Pierre polie et brillante.","Associée à l’équilibre, à la stabilité émotionnelle, à l’harmonie et au sentiment de sécurité.","Eau claire, fumée de sauge ou lumière de la lune. Éviter le soleil prolongé.","Je suis stable et en équilibre.","Septaria, Œil de faucon, Citrine, Agate mousse"],
      ["quartz fume","Ancrage, Lâcher-prise, Protection","Quartz brun à gris, translucide.","Associée à l’ancrage et au lâcher-prise face au stress.","Eau claire ou fumée de sauge.","Je laisse partir ce qui me pèse.","Obsidienne, Tourmaline noire, Quartz clair"]
    ];
    function N(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim()}
    function findKB(n){n=N(n);if(!n)return null;for(var i=0;i<KB.length;i++)if(KB[i][0].split('|').indexOf(n)>=0)return KB[i];return null}
    window.cryAuto=function(){
      var c=CR.c[CI];if(!c||lk())return;var e=findKB(c.n);if(!e)return;
      var ch=0;['t','d','b','p','x','a'].forEach(function(k,j){if(!String(c[k]||'').trim()){c[k]=e[j+1];ch=1}});
      if(!ch)return;save();
      [].forEach.call(document.querySelectorAll('.cry [data-k]'),function(f){f.value=c[f.getAttribute('data-k')]||''});
      [].forEach.call(document.querySelectorAll('.cry textarea'),window.cryGrow);
      var h=document.querySelector('.cyhint');if(h)h.remove();
    };
    var SEED=[["Œil de faucon",""],["Rhodochrosite",""],["Chrysocolle",""],["Citrine",""],["Apatite bleue",""],["Septaria",""],["Labradorite",""],["Agate mousse",""],["Agate noire",""],["Améthyste",""],["Quartz rose",""]];
    try{CR.c.forEach(function(c){if(c.i&&c.i.indexOf('img-cr-')===0)c.i=''});save()}catch(e){}
    try{
      if(!localStorage.getItem('ag-cr-seed')){
        SEED.forEach(function(x){
          if(CR.c.some(function(c){return N(c.n)===N(x[0])}))return;
          var e=findKB(x[0])||['','','','','','',''];
          CR.c.push({id:nid(),n:x[0],t:e[1],d:e[2],b:e[3],p:e[4],x:e[5],a:e[6],i:x[1]});
        });
        save();localStorage.setItem('ag-cr-seed','1');
      }
    }catch(e){}
    try{if(!localStorage.getItem('ag-cr-fill99')){CR.c.forEach(function(c){var e=findKB(c.n);if(!e)return;['t','d','b','p','x','a'].forEach(function(k,j){if(!String(c[k]||'').trim())c[k]=e[j+1]})});save();localStorage.setItem('ag-cr-fill99','1')}}catch(e){}
    try{if(!localStorage.getItem('ag-cr-cel')){
      if(!CR.c.some(function(c){return N(c.n)==='celestine'})){var e=findKB('Célestine');CR.c.push({id:nid(),n:'Célestine',t:e[1],d:e[2],b:e[3],p:e[4],x:e[5],a:e[6],i:''});save()}
      localStorage.setItem('ag-cr-cel','1')}}catch(e){}
    try{if(!localStorage.getItem('ag-cr-fa')){
      if(!CR.c.some(function(c){return N(c.n)==='flower agate'})){var e=findKB('Flower agate');CR.c.push({id:nid(),n:'Flower agate',t:e[1],d:e[2],b:e[3],p:e[4],x:e[5],a:e[6],i:''});save()}
      localStorage.setItem('ag-cr-fa','1')}}catch(e){}
    try{if(!localStorage.getItem('ag-cr-ar')){
      if(!CR.c.some(function(c){return N(c.n)==='agate rubanee'})){var e=findKB('Agate rubanée');CR.c.push({id:nid(),n:'Agate rubanée',t:e[1],d:e[2],b:e[3],p:e[4],x:e[5],a:e[6],i:''});save()}
      localStorage.setItem('ag-cr-ar','1')}}catch(e){}
    try{if(!localStorage.getItem('ag-cr-ar2')){
      CR.c.forEach(function(c){if(N(c.n)==='agate rubanee'&&c.a==='Agate mousse, Agate noire, Quartz fumé'){c.a='Septaria, Œil de faucon, Citrine, Agate mousse'}});
      save();localStorage.setItem('ag-cr-ar2','1')}}catch(e){}
    window.cryLock=function(){var o={};try{o=JSON.parse(localStorage.getItem('ag-plk'))||{}}catch(e){}if(o.dream)delete o.dream;else o.dream=1;try{localStorage.setItem('ag-plk',JSON.stringify(o))}catch(e){}render()};
    window.cryOpen=function(){CV=1;render();window.scrollTo(0,0)};
    window.cryBack=function(){if(CV===2)window.cryAuto();CV=0;render();window.scrollTo(0,0)};
    window.cryList=function(){if(CV===2)window.cryAuto();CV=1;render();window.scrollTo(0,0)};
    window.cryDet=function(k){CI=k;CV=2;AR=0;render();window.scrollTo(0,0)};
    window.cryAdd=function(){if(lk())return;CR.c.push({id:nid(),n:'',t:'',d:'',b:'',p:'',x:'',a:'',i:''});save();CI=CR.c.length-1;CV=2;AR=0;render();window.scrollTo(0,0)};
    window.cryF=function(k,v){var c=CR.c[CI];if(!c||lk())return;c[k]=v;save()};
    window.cryGrow=function(t){t.style.height='auto';t.style.height=t.scrollHeight+'px'};
    window.cryPic=function(inp){
      var f=inp.files&&inp.files[0],c=CR.c[CI];if(!f||!c||lk())return;
      var id=nid();
      thumb(f).then(function(t){return put('full',id,f).then(function(){return put('thumb',id,t)})}).then(function(){
        var old=c.i;c.i='idb:'+id;save();rmRef(old);render();
      }).catch(function(){alert('La photo n’a pas pu être enregistrée.')});
    };
    window.cryDel=function(b){
      var c=CR.c[CI];if(!c||lk())return;
      if(!AR){AR=1;b.textContent='Appuie encore pour confirmer';return}
      rmRef(c.i);CR.c.splice(CI,1);save();AR=0;CV=1;render();window.scrollTo(0,0);
    };
    var _vp=visionPage;
    visionPage=function(){
      if(isPast())return _vp();
      if(CV)return page();
      var h=_vp();
      return h.indexOf('class="dbd"')<0?h:h.replace('<div class="dbd">','<div class="dbd"><button class="cym" aria-label="Mes cristaux" onclick="cryOpen()"><img src="img-crystal-medal.webp" alt="">'+ST+ST.replace('class="cys"','class="cys cys2"')+'</button>');
    };
    var _rd=render;
    render=function(){
      if(CV&&!(TABS[cur]==='Dream board'&&dk===null&&wk===null&&mo===null&&ya===null))CV=0;
      var r=_rd.apply(this,arguments);
      if(CV===2){var f=function(){[].forEach.call(document.querySelectorAll('.cry textarea'),window.cryGrow)};f();requestAnimationFrame(f)}
      return r;
    };
    if(typeof swipeNav!=='undefined'){var _sw=swipeNav;swipeNav=function(){if(CV)return;return _sw.apply(this,arguments)}}
    var G='linear-gradient(180deg,#fff,#f4f2f1 60%,#e5e2e1) padding-box,linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box';
    var st=document.createElement('style');
    st.textContent='.dbd{position:relative}'
     +'.dbd:has(.cym) h1.dbt{margin-top:12px}.dbd>.plkrow{justify-content:flex-start!important}'
     +'.cym{position:absolute;right:0;top:-2px;width:50px;border:0;background:none;padding:0;cursor:pointer;z-index:5;filter:drop-shadow(0 7px 7px rgba(137,90,100,.3));-webkit-tap-highlight-color:transparent}'
     +'.cym img{display:block;width:100%;height:auto}.cym:active{transform:scale(.96)}'
     +'.cys{position:absolute;left:-17px;top:4px;width:14px;height:14px;animation:cytw 3.2s ease-in-out infinite}.cys2{left:-10px;top:24px;width:9px;height:9px;animation-delay:1.4s}@keyframes cytw{0%,100%{opacity:.55;transform:scale(.9)}50%{opacity:1;transform:scale(1.1)}}'
     +'#view:has(.plkm) .cym,#view:has(.plkm) .cym *{pointer-events:auto!important}'
     +'#view.dmv:has(.cry){background:linear-gradient(180deg,#fbfaf9,#f1f0ee 60%,#eae9e7)!important}'
     +'.cry{--cyg:'+G+';max-width:520px;margin:0 auto;padding:6px 8px 36px;color:#4a484b}'
     +'.cyb{border:0;background:none;color:#895a64;font:600 14px Lora,serif;padding:6px 2px;cursor:pointer}'
     +'.cyt{font:400 52px/1.1 "Great Vibes",cursive;text-align:center;margin:6px 0 18px;color:#39393b}'
     +'.cyg{display:grid;grid-template-columns:1fr 1fr;gap:22px 14px;align-items:start}'
     +'.cyc{border:0;padding:0;text-align:left;background:none;font:inherit;color:inherit;cursor:pointer}'
     +'.cyp{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;border-radius:20px;overflow:hidden;background:linear-gradient(135deg,#fdfdfc,#efe6e4);box-shadow:0 18px 24px -12px rgba(57,57,59,.55)}'
     +'.cyp img{width:100%;height:100%;object-fit:cover;display:block}.cyp svg{width:46%;opacity:.55}'
     +'.cyn{position:relative;z-index:2;box-sizing:border-box;margin:-14px -6px 12px;padding:10px 12px;text-align:center;overflow:hidden;border-radius:16px;border:2px solid rgba(204,183,179,.95);font:700 15px Lora,serif;color:#39393b;text-shadow:0 1px 0 rgba(255,255,255,.9);background:linear-gradient(180deg,#f1eeed 0%,#e4dfdd 48%,#d6d0ce 52%,#efeceb 100%);box-shadow:inset 0 2px 1px #fff,inset 0 -3px 4px rgba(255,255,255,.95),inset 0 0 0 1px rgba(255,255,255,.65),inset 0 -14px 16px -10px rgba(110,96,92,.5),0 18px 22px -10px rgba(57,57,59,.65),0 4px 7px rgba(57,57,59,.22)}'
     +'.cyn::before{content:"";position:absolute;top:0;right:0;bottom:0;left:0;z-index:-1;pointer-events:none;background:linear-gradient(105deg,rgba(255,255,255,0) 8%,rgba(255,255,255,.95) 26%,rgba(255,255,255,.95) 34%,rgba(255,255,255,0) 46%),linear-gradient(105deg,rgba(255,255,255,0) 54%,rgba(255,255,255,.85) 60%,rgba(255,255,255,0) 66%)}'
     +'.cyn::after{content:"";position:absolute;left:5px;right:5px;top:3px;height:46%;z-index:-1;pointer-events:none;border-radius:12px 12px 40px 40px/12px 12px 14px 14px;background:linear-gradient(180deg,#fff,rgba(255,255,255,.35))}'
     +'.cych{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0}.cych span{background:linear-gradient(#fff,#f1efee) padding-box,linear-gradient(135deg,#fff,#d9d8d6 50%,#c6c5c3) border-box;border:1.5px solid transparent;color:#4a484b;font:500 11px Lora,serif;border-radius:999px;padding:3px 10px;box-shadow:0 4px 6px -4px rgba(82,81,86,.4)}'
     +'.cya{border:2px dashed #d9b0b6;border-radius:20px;background:rgba(255,255,255,.5);aspect-ratio:1/1;color:#895a64;display:flex;flex-direction:column;align-items:center;justify-content:center;font:13px Lora,serif;cursor:pointer}.cya i{font:300 36px Georgia,serif;font-style:normal}'
     +'.cyph{position:relative;aspect-ratio:4/3;border-radius:24px;margin-top:8px;cursor:pointer}'
     +'.cycam{position:absolute;right:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 12px;font:600 11px Lora,serif;color:#895a64}'
     +'.cyf{display:block;width:100%;box-sizing:border-box;margin:0;border:2px solid transparent!important;border-radius:14px;background:var(--cyg)!important;padding:10px 14px;font:16px/1.6 Lora,Georgia,serif;color:#39393b!important;-webkit-text-fill-color:#39393b;resize:none;overflow:hidden;outline:none}'
     +'.cyf.cynm{margin-top:16px;text-align:center;font:400 34px/1.3 "Great Vibes",cursive}'
     +'.cyf.cyw{margin-top:10px;text-align:center}'
     +'.cyh{font:400 30px Allura,cursive;margin:18px 0 4px;color:#4a484b}'
     +'.cydl{display:block;margin:22px auto 0;border:0;background:none;color:#895a64;font:600 14px Lora,serif;cursor:pointer}'
     +'.cyrow{justify-content:space-between!important}.cye{text-align:center;font:italic 15px/1.5 Lora,serif;color:#895a64;margin:0 12px 18px}'
     +'.plk{width:34px!important;height:34px!important;border:2px solid transparent!important;color:#6a5a5e!important;'
     +'background:radial-gradient(ellipse 60% 30% at 50% 10%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#fff,#efedec) padding-box,linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box!important;'
     +'box-shadow:inset 0 2px 0 #fff,inset 0 -5px 6px -4px rgba(110,96,92,.3),0 7px 10px -5px rgba(82,81,86,.45)!important}'
     +'.plk.on{color:#fff!important;background:radial-gradient(ellipse 60% 30% at 50% 10%,rgba(255,255,255,.45),rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124) padding-box,linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 8px 12px -6px rgba(40,40,44,.6)!important}'
     +'.plk svg{width:17px!important;height:17px!important}';
    document.head.appendChild(st);
    try{render()}catch(e){}
  }catch(e){console.warn('app-crystals.js ignoré :',e)}
})();
