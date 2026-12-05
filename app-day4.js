/* v72 : page du jour (Polaroid de app-day3.js) : image par défaut quand il n'y a pas de photo, date en grand, jour en petit.
   Fichier à part, chargé après app-mylife.js : il ne dépend d'aucun autre fichier et ne peut pas être écrasé par une autre modification.
   S'il ne trouve pas le bloc "Ajouter une photo", il ne change rien. Tout est dans un try/catch. */
(function(){
  'use strict';
  try{
    var _dp=dayPage;
    dayPage=function(){
      var h=_dp();
      try{
        return h.replace(/<label class="dpm dpm0">[\s\S]*?<\/label>/,function(m){
          var inner=m.replace('<label class="dpm dpm0">','').replace(/<span>[^<]*<\/span>/,'').replace('</label>','');
          return '<div class="dpm dpmd"><img class="dpdi" src="img-day-default.webp" alt=""><label class="dcam" aria-label="Ajouter une photo">'+inner+'</label></div>';
        });
      }catch(e){return h}
    };
    var st=document.createElement('style');
    st.textContent='.dpl .dpmd{background:#fff}'
     +'.dpl .dpdi{display:block;width:100%;height:auto;aspect-ratio:1/.82;object-fit:contain;background:#fff}'
     +'.dpl .dpmd .dcam{box-shadow:0 2px 8px rgba(57,57,59,.22)}'
     +'#view .dpl .dpd{display:flex!important;flex-direction:column!important;min-width:0}'
     +'#view .dpl .dpd span{order:2;margin:3px 0 0!important;font:italic 500 25px/1.1 "Lora",Georgia,serif!important;letter-spacing:0!important;text-transform:none!important;color:#39393b!important}'
     +'#view .dpl .dpd b{order:1;font:600 10px/1.1 "Montserrat",sans-serif!important;font-style:normal!important;letter-spacing:.2em!important;text-transform:uppercase;color:#a8707c!important}';
    document.head.appendChild(st);
  }catch(e){console.warn('app-day4.js ignoré :',e)}
})();

/* v79 : accueil, bande "Cette semaine" : le point sous chaque jour prend une nuance de vieux rose
   selon le nombre d'exercices cochés (classes e1 à e5, couleurs dans style-late.css). Aucun exercice : pas de point.
   Fichier à part pour ne pas toucher app-extras.js. Tout est dans un try/catch. */
(function(){
  try{
    var _hp=homePage;
    homePage=function(){
      var h=_hp();
      try{
        var tpl=document.createElement('template');tpl.innerHTML=h;
        var cache={};
        Array.prototype.forEach.call(tpl.content.querySelectorAll('.wks .wkc'),function(b){
          var m=/homeDay\((\d+),(\d+),(\d+)\)/.exec(b.getAttribute('onclick')||'');
          var dot=b.querySelector('.wdt i.ex');
          if(!m||!dot)return;
          var d=new Date(+m[1],+m[2],+m[3]),n=0;
          ACTH.forEach(function(a){
            if(a[0]!=='mx'&&a[0]!=='sx'){try{if(isDone(a[0],d,cache))n++}catch(e){}}
          });
          if(n)dot.className='ex e'+Math.min(n,5);else dot.parentNode.removeChild(dot);
        });
        return tpl.innerHTML;
      }catch(e){return h}
    };
    try{render()}catch(e){}
  }catch(e){console.warn('points de la semaine ignorés :',e)}
})();

/* v89 : page du jour : petit cadenas en haut a droite du bandeau "Another day in paradise".
   Place sur la meme ligne que "Retour", a droite. Cadenas ferme = page "barree" : plus aucune modification possible (textes, photos, humeur, icones, objectifs),
   on peut encore la regarder, faire defiler les photos, changer de jour (fleches, glissement) et utiliser "Retour".
   Un seul geste pour le fermer ou le rouvrir, pas de code. Etat garde jour par jour dans la cle 'ag-dlock'.
   Tout est dans un try/catch. */
(function(){
  try{
    var KEY='ag-dlock';
    function ld(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
    function kf(){return dy[0]+'-'+dy[1]+'-'+dy[2]}
    var OPEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.4-2.1"/></svg>';
    var CLOSED='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    window.dayLock=function(){
      var o=ld(),k=kf();
      if(o[k])delete o[k];else o[k]=1;
      try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
      try{render()}catch(e){}
    };
    var _dl=dayPage;
    dayPage=function(){
      var h=_dl();
      try{
        var on=!!ld()[kf()];
        var btn='<button class="dlk'+(on?' on':'')+'" aria-label="'+(on?'D\u00e9verrouiller la page':'Verrouiller la page')+'" onclick="dayLock()">'+(on?CLOSED:OPEN)+'</button>'+(on?'<i class="dlkm"></i>':'');
        /* le cadenas se place sur la meme ligne que "Retour", a droite */
        var tpl=document.createElement('template');tpl.innerHTML=h;
        var els=tpl.content.querySelectorAll('button,a,[onclick]'),back=null,i,t;
        for(i=0;i<els.length;i++){t=(els[i].textContent||'').trim();if(t.length<25&&/retour/i.test(t)){back=els[i];break}}
        if(back&&back.parentNode){
          var row=document.createElement('div');row.className='dlkrow';
          back.parentNode.insertBefore(row,back);row.appendChild(back);row.insertAdjacentHTML('beforeend',btn);
          return tpl.innerHTML;
        }
        /* si "Retour" est introuvable : cadenas dans le coin du bandeau */
        return h.replace('<div class="dbn">','<div class="dbn">'+btn);
      }catch(e){return h}
    };
    var L='#view:has(.dlkm)';
    var st=document.createElement('style');
    st.textContent='.dlkrow{display:flex;align-items:center;justify-content:space-between;gap:8px;box-sizing:border-box;flex:1 1 100%;width:100%;max-width:100%}'
     +'.dlk{position:relative;flex:0 0 auto;margin-left:auto;margin-right:0;width:28px;height:28px;border-radius:50%;border:1.5px solid #707072;background:rgba(255,255,255,.95);color:#39393b;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 5px rgba(57,57,59,.18)}'
     +'.dbn .dlk{position:absolute;top:8px;right:11px;z-index:6}'
     +'.dlk svg{width:15px;height:15px;display:block}'
     +'.dlk.on{background:linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124);border-color:#39393b;color:#fff}'
     +L+' *{pointer-events:none!important}'
     +L+' .dlkrow,'+L+' .dlkrow *,'+L+' .dlk,'+L+' .dlk *,'+L+' .dpn,'+L+' .dpn *,'+L+' .dcs{pointer-events:auto!important}'
     +L+' .dcam,'+L+' .dcp>button{display:none!important}';
    document.head.appendChild(st);
    try{render()}catch(e){}
  }catch(e){console.warn('cadenas de la page du jour ignoré :',e)}
})();

/* v92 : cadenas sur les pages "Dream board" et "My life" (meme cadenas charcoal que la page du jour).
   Une ligne en haut de la page, cadenas a droite. Cle 'ag-plk' : {"mylife":1,"dream":1} (un verrou par onglet).
   Les pages sont reperees par la classe de #view : .ptv = My life, .dmv + .dbd = Dream board.
   Verrouille : plus d'ajout, de suppression, de deplacement ni de modification (photos, albums, legendes, intentions, mots).
   Restent possibles : onglets, defilement, ouvrir un album et revenir, voir une photo en grand (sans le bouton Supprimer), ouvrir la Bucket list.
   Le cadenas est ajoute apres chaque affichage par un MutationObserver sur #view : il ne depend pas de l'ordre des fichiers.
   Tout est dans un try/catch. */
(function(){
  try{
    var KEY='ag-plk';
    function ld(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
    var OPEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.4-2.1"/></svg>';
    var CLOSED='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
    function pageKey(v){
      if(v.classList.contains('ptv'))return 'mylife';
      if(v.classList.contains('dmv')&&v.querySelector('.dbd'))return 'dream';
      return null;
    }
    window.pageLock=function(){
      var v=document.getElementById('view');if(!v)return;
      var k=pageKey(v);if(!k)return;
      var o=ld();
      if(!o[k]){
        /* on sort du mode Organiser avant de barrer la page */
        try{
          if(k==='mylife'&&v.querySelector('.ptob.on')&&window.ptOrg)window.ptOrg();
          else if(k==='dream'&&v.querySelector('.dbog.gd')&&window.vbOrg)window.vbOrg();
        }catch(e){}
        o[k]=1;
      }else delete o[k];
      try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
      try{render()}catch(e){}
    };
    function lockUI(){
      var v=document.getElementById('view');if(!v)return;
      var k=pageKey(v),o=ld(),on=!!(k&&o[k]);
      document.documentElement.classList.toggle('plkon',on);
      if(!k)return;
      var host=v.querySelector(k==='mylife'?'.ptp':'.dbd');if(!host)return;
      var row=host.querySelector(':scope>.plkrow'),st=on?'1':'0';
      if(row&&row.getAttribute('data-on')===st)return;
      if(row)row.remove();
      row=document.createElement('div');row.className='plkrow';row.setAttribute('data-on',st);
      row.innerHTML='<button class="plk'+(on?' on':'')+'" aria-label="'+(on?'D\u00e9verrouiller la page':'Verrouiller la page')+'" onclick="pageLock()">'+(on?CLOSED:OPEN)+'</button>'+(on?'<i class="plkm"></i>':'');
      host.insertBefore(row,host.firstChild);
    }
    /* appui long sur une photo (photo du mois) : ignore quand la page est barree */
    document.addEventListener('pointerdown',function(e){
      if(!document.documentElement.classList.contains('plkon'))return;
      var t=e.target;if(t&&t.closest&&t.closest('.ptph'))e.stopPropagation();
    },true);
    var L='#view:has(.plkm)';
    var st=document.createElement('style');
    st.textContent='.plkrow{display:flex;align-items:center;justify-content:flex-end;margin:0 0 6px}'
     +'.plk{position:relative;flex:0 0 auto;width:28px;height:28px;border-radius:50%;border:1.5px solid #707072;background:rgba(255,255,255,.95);color:#39393b;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;box-shadow:0 2px 5px rgba(57,57,59,.18)}'
     +'.plk svg{width:15px;height:15px;display:block}'
     +'.plk.on{background:linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124);border-color:#39393b;color:#fff}'
     +L+' *{pointer-events:none!important}'
     +L+' .plkrow,'+L+' .plkrow *,'+L+' .pta:not(.ptn),'+L+' .ptbk:not(.ptdl),'+L+' .ptph,'+L+' .dbk{pointer-events:auto!important}'
     +L+' .ptn,'+L+' .ptdl,'+L+' .ptob,'+L+' .ptad,'+L+' .ptdh,'+L+' .ptar,'+L+' .dbd .vx,'+L+' .dbd .pol.add,'+L+' .dbd .dbog,'+L+' .dbd .dbad,'+L+' .dbd .vbar,'+L+' .dbd .wd i{display:none!important}'
     +'html.plkon #ptv .ptbt button:first-child{display:none!important}';
    document.head.appendChild(st);
    function start(){
      var v=document.getElementById('view');
      if(!v){setTimeout(start,300);return}
      new MutationObserver(lockUI).observe(v,{childList:true});
      lockUI();
    }
    start();
  }catch(e){console.warn('cadenas Dream board / My life ignoré :',e)}
})();
