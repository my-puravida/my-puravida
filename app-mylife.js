/* v67 : onglet "My life" (ex Photos), photos du Dream board déplaçables, image par défaut de la page du jour.
   v69 : onglet Memories (années précédentes) : bandeau "Memories" et pastilles d'années comme le Dream board.
   v71 : date plus grande, jour plus petit dans la Polaroid.
   v70 : image par défaut remise dans la Polaroid de la page du jour (app-day3.js).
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
    var _rd=render;
    render=function(){
      var r=_rd.apply(this,arguments);
      if(!document.querySelector('.vbg'))VBO=false;
      relabel();
      return r;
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

    /* 4. Memories (années précédentes) : bandeau encadré "Memories" à la place du grand titre,
          pastilles d'années au style verre du Dream board (classe vby), sans le titre ni la phrase d'intention */
    var BAN='<div class="mmban"><b>Memories</b></div>';
    var _pp=pastPage;
    pastPage=function(){
      var h=_pp();
      h=h.replace(/<div class="yhd">[\s\S]*?<\/svg><\/div><\/div>/,BAN);
      h=h.replace('<div class="ypl">','<div class="ypl vby">');
      h=h.replace(/<span class="vbk">[^<]*<\/span><h1 class="vbt">[^<]*<\/h1><div class="dv"><i><\/i><\/div>/,'');
      h=h.replace(/<div class="vbm"[\s\S]*?<\/div>/,'');
      return h;
    };

    var st=document.createElement('style');
    st.textContent='.pol.vbo{position:relative}.pol.vbo .vx{display:none}'
     +'.vbar{position:absolute;left:4px;right:4px;top:40%;display:flex;justify-content:space-between;z-index:6;pointer-events:none}'
     +'.vbar button{pointer-events:auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.94);color:#895a64;font-size:22px;line-height:1;padding:0;cursor:pointer;box-shadow:0 4px 8px -4px rgba(57,57,59,.6)}'
     /* v70 : image par défaut dans la Polaroid de la page du jour */
     +'.dpl .dpmd{background:#fff}'
     +'.dpl .dpdi{display:block;width:100%;height:auto;aspect-ratio:1/.82;object-fit:contain;background:#fff}'
     +'.dpl .dpmd .dcam{box-shadow:0 2px 8px rgba(57,57,59,.22)}'
     /* v71 : date plus grande dans la Polaroid, jour de la semaine plus petit */
     +'.dpl .dpd span{order:2;margin:2px 0 0;font:italic 500 19px/1.15 "Lora",Georgia,serif;letter-spacing:0;text-transform:none;color:#39393b}'
     +'.dpl .dpd b{order:1;font:600 10px/1.1 "Montserrat",sans-serif;font-style:normal;letter-spacing:.2em;text-transform:uppercase;color:#a8707c}'
     +'.dpl .dpd{display:flex;flex-direction:column;min-width:0}'
     /* v69 : Memories, fond marbre comme le Dream board + bandeau en verre */
     +'#view:has(.pyv){background:linear-gradient(rgba(248,248,246,.35),rgba(238,238,236,.3)),var(--hb) top center/100% auto no-repeat,#efefed;border-radius:20px;padding-bottom:14px}'
     +'#view:has(.pyv) .vbp::before{display:none}'
     +'.pyv .vby{margin:14px 0 12px!important}'
     +'.mmban{width:min(420px,96%);box-sizing:border-box;margin:4px auto 12px;padding:2px 10px 8px;border:3px solid transparent;border-radius:26px;text-align:center;'
     +'background:linear-gradient(180deg,#ffffff 0%,#f4f2f1 60%,#e5e2e1 100%) padding-box,linear-gradient(135deg,#f8e8e1 0%,#c99a8f 45%,#f2dad2 70%,#b98d84 100%) border-box;'
     +'box-shadow:inset 0 2px 0 #fff,inset 0 -10px 12px -8px rgba(110,96,92,.3),0 18px 18px -10px rgba(57,57,59,.35),0 4px 6px rgba(57,57,59,.15)}'
     +'.mmban b{display:block;font:400 66px/1.3 "Great Vibes","Dancing Script","Caveat",cursive;color:#1f1f21;text-shadow:0 1px 0 rgba(255,255,255,.9)}';
    document.head.appendChild(st);
    relabel();
  }catch(e){console.warn('app-mylife.js ignoré :',e)}
})();
