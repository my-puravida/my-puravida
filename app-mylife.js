/* v68 : onglet "My life" (ex Photos), photos du Dream board déplaçables, image par défaut dans la Polaroid de la page du jour.
   Fichier chargé en dernier (après app-cover.js). Tout est dans un try/catch : en cas d'erreur, le reste de l'app n'est pas touché. */
(function(){
  'use strict';
  try{
    var VBO=false;

    /* 1. L'onglet "Photos" s'appelle "My life" (le nom interne reste 'Photos' pour ne rien casser) */
    function relabel(){
      try{
        var i=TABS.indexOf('Photos'),bs=document.querySelectorAll('#tabs button');
        if(i<0||!bs[i])return;
        var w=document.createTreeWalker(bs[i],NodeFilter.SHOW_TEXT,null),n;
        while((n=w.nextNode())){if(n.nodeValue.trim()==='Photos')n.nodeValue=n.nodeValue.replace('Photos','My life')}
      }catch(e){}
    }

    /* 2. Dream board : déplacer les photos avec les flèches (mode Organiser) */
    window.vbOrg=function(){VBO=!VBO;render()};
    window.vbMv=function(i,d){
      var j=i+d;
      if(typeof VB==='undefined'||!VB.p||j<0||j>=VB.p.length)return;
      var x=VB.p.splice(i,1)[0];VB.p.splice(j,0,x);vbS();render();
    };
    var _vp=visionPage;
    visionPage=function(){
      var h=_vp(),n=0;
      if(typeof VB==='undefined'||!VB.p||VB.p.length<2)return h;
      if(VBO){
        h=h.replace(/<figure class="pol"([^>]*)>/g,function(m,a){
          var i=n++;
          return '<figure class="pol vbo"'+a+'><div class="vbar"><button aria-label="Avant" onclick="event.stopPropagation();vbMv('+i+',-1)">\u2039</button><button aria-label="Après" onclick="event.stopPropagation();vbMv('+i+',1)">\u203A</button></div>';
        });
      }
      return h.replace('<div class="vbg">','<div class="ptor"><button class="ptob'+(VBO?' on':'')+'" onclick="vbOrg()">'+(VBO?'Terminé':'Organiser')+'</button></div><div class="vbg">');
    };

    /* 3. Page du jour : sans photo, l'image par défaut remplace "Ajouter une photo" dans la Polaroid.
          L'appareil photo reste en haut à gauche ; dès qu'une photo est ajoutée, elle prend la place de l'image. */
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

    var _rd=render;
    render=function(){
      var r=_rd.apply(this,arguments);
      if(!document.querySelector('.vbg'))VBO=false;
      relabel();
      return r;
    };

    var st=document.createElement('style');
    st.textContent='.pol.vbo{position:relative}.pol.vbo .vx{display:none}'
     +'.vbar{position:absolute;left:4px;right:4px;top:40%;display:flex;justify-content:space-between;z-index:6;pointer-events:none}'
     +'.vbar button{pointer-events:auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.94);color:#895a64;font-size:22px;line-height:1;padding:0;cursor:pointer;box-shadow:0 4px 8px -4px rgba(57,57,59,.6)}'
     +'.dpl .dpmd{background:#fff}'
     +'.dpl .dpdi{display:block;width:100%;height:auto;aspect-ratio:1/.82;object-fit:contain;background:#fff}'
     +'.dpl .dpmd .dcam{box-shadow:0 2px 8px rgba(57,57,59,.22)}';
    document.head.appendChild(st);
    relabel();
  }catch(e){console.warn('app-mylife.js ignoré :',e)}
})();
