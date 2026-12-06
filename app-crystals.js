/* v94 : cristaux. Medaillon sur le Dream board -> page "Mes cristaux" (photo, nom, mots, description, bienfaits, purification, intentions).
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
    function page(){
      var L=lk(),ro=L?' readonly':'',h='<div class="cry'+(L?' cylk':'')+'">',c=CR.c[CI];
      if(CV===2&&!c)CV=1;
      if(CV===1){
        h+='<button class="cyb" onclick="cryBack()">← Dream board</button><h1 class="cyt">Mes cristaux</h1><div class="cyg">';
        CR.c.forEach(function(x,k){h+='<button class="cyc" onclick="cryDet('+k+')"><div class="cyp">'+img(x)+'</div><div class="cyn">'+(E(x.n)||'Sans nom')+'</div>'+chips(x)+'</button>'});
        if(!L)h+='<button class="cya" onclick="cryAdd()"><i>+</i>Ajouter un cristal</button>';
        return h+'</div></div>';
      }
      h+='<button class="cyb" onclick="cryList()">← Mes cristaux</button>';
      h+='<label class="cyp cyph">'+img(c)+(L?'':'<span class="cycam">'+(c.i?'Changer la photo':'Ajouter une photo')+'</span><input type="file" accept="image/*" hidden onchange="cryPic(this)">')+'</label>';
      h+='<input class="cyf cynm" value="'+E(c.n)+'" placeholder="Nom du cristal"'+ro+' oninput="cryF(\'n\',this.value)">';
      h+='<input class="cyf cyw" value="'+E(c.t)+'" placeholder="Amour, Calme…"'+ro+' oninput="cryF(\'t\',this.value)">';
      SEC.forEach(function(s){h+='<h3 class="cyh">'+s[1]+'</h3><textarea class="cyf cyx" rows="2" placeholder="'+s[2]+'"'+ro+' oninput="cryF(\''+s[0]+'\',this.value);cryGrow(this)">'+E(c[s[0]])+'</textarea>'});
      if(!L)h+='<button class="cydl" onclick="cryDel(this)">Supprimer ce cristal</button>';
      return h+'</div>';
    }
    window.cryOpen=function(){CV=1;render();window.scrollTo(0,0)};
    window.cryBack=function(){CV=0;render();window.scrollTo(0,0)};
    window.cryList=function(){CV=1;render();window.scrollTo(0,0)};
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
      return h.indexOf('class="dbd"')<0?h:h.replace('<div class="dbd">','<div class="dbd"><button class="cym" aria-label="Mes cristaux" onclick="cryOpen()"><img src="img-crystal-medal.webp" alt=""><i class="cys">✦</i><i class="cys cys2">✦</i></button>');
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
     +'.dbd:has(.cym) h1.dbt{padding-right:60px;font-size:clamp(40px,11.5vw,50px)}'
     +'.cym{position:absolute;right:4px;top:38px;width:58px;border:0;background:none;padding:0;cursor:pointer;z-index:5;filter:drop-shadow(0 8px 8px rgba(57,57,59,.3));-webkit-tap-highlight-color:transparent}'
     +'.cym img{display:block;width:100%;height:auto}.cym:active{transform:scale(.96)}'
     +'.cys{position:absolute;left:-18px;top:4px;color:#cdb892;font-style:normal;font-size:16px;line-height:1}.cys2{left:-12px;top:28px;font-size:10px}'
     +'#view:has(.plkm) .cym,#view:has(.plkm) .cym *{pointer-events:auto!important}'
     +'#view.dmv:has(.cry){background:linear-gradient(180deg,#fbfaf9,#f1f0ee 60%,#eae9e7)!important}'
     +'.cry{--cyg:'+G+';max-width:520px;margin:0 auto;padding:6px 8px 36px;color:#4a484b}'
     +'.cyb{border:0;background:none;color:#895a64;font:600 14px Lora,serif;padding:6px 2px;cursor:pointer}'
     +'.cyt{font:400 52px/1.1 "Great Vibes",cursive;text-align:center;margin:6px 0 18px;color:#39393b}'
     +'.cyg{display:grid;grid-template-columns:1fr 1fr;gap:22px 14px;align-items:start}'
     +'.cyc{border:0;padding:0;text-align:left;background:none;font:inherit;color:inherit;cursor:pointer}'
     +'.cyp{display:flex;align-items:center;justify-content:center;aspect-ratio:1/1;border-radius:20px;overflow:hidden;background:linear-gradient(135deg,#fdfdfc,#efe6e4);box-shadow:0 18px 24px -12px rgba(57,57,59,.55)}'
     +'.cyp img{width:100%;height:100%;object-fit:cover;display:block}.cyp svg{width:46%;opacity:.55}'
     +'.cyn{position:relative;margin:-14px -6px 0;border:2px solid transparent;border-radius:16px;background:var(--cyg);padding:8px;text-align:center;font:700 14px Lora,serif;color:#39393b;box-shadow:inset 0 2px #fff,0 12px 16px -10px rgba(57,57,59,.5)}'
     +'.cych{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:8px 0 0}.cych span{font:600 11px Lora,serif;color:#895a64;background:#f6e9eb;border-radius:999px;padding:3px 10px}'
     +'.cya{border:2px dashed #d9b0b6;border-radius:20px;background:rgba(255,255,255,.5);aspect-ratio:1/1;color:#895a64;display:flex;flex-direction:column;align-items:center;justify-content:center;font:13px Lora,serif;cursor:pointer}.cya i{font:300 36px Georgia,serif;font-style:normal}'
     +'.cyph{position:relative;aspect-ratio:4/3;border-radius:24px;margin-top:8px;cursor:pointer}'
     +'.cycam{position:absolute;right:10px;bottom:10px;background:rgba(255,255,255,.92);border-radius:999px;padding:4px 12px;font:600 11px Lora,serif;color:#895a64}'
     +'.cyf{display:block;width:100%;box-sizing:border-box;margin:0;border:2px solid transparent!important;border-radius:14px;background:var(--cyg)!important;padding:10px 14px;font:16px/1.6 Lora,Georgia,serif;color:#39393b!important;-webkit-text-fill-color:#39393b;resize:none;overflow:hidden;outline:none}'
     +'.cyf.cynm{margin-top:16px;text-align:center;font:400 34px/1.3 "Great Vibes",cursive}'
     +'.cyf.cyw{margin-top:10px;text-align:center}'
     +'.cyh{font:400 30px Allura,cursive;margin:18px 0 4px;color:#4a484b}'
     +'.cydl{display:block;margin:22px auto 0;border:0;background:none;color:#895a64;font:600 14px Lora,serif;cursor:pointer}';
    document.head.appendChild(st);
    try{render()}catch(e){}
  }catch(e){console.warn('app-crystals.js ignoré :',e)}
})();
