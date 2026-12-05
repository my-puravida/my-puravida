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
