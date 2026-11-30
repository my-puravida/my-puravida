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
