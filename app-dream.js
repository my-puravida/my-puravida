/* v82 : page Dream board (polaroids avec ruban, filtre léger sur les photos, verre blanc et reflets, calligraphie).
   Chargé après app-bucket.js : redéfinit visionPage() pour l'onglet Dream board seulement (2027).
   Memories (années précédentes) garde l'ancienne mise en page : si isPast(), on rend la version d'avant.
   Les données (VB.p, VB.m, VB.w, VB.t) et les fonctions vbCap, vbDel, vbT, vbWAdd, vbWDel, vbAdd, vbMv, vbOrg, vbSetY, blOpen ne changent pas.
   Le bouton Organiser appelle vbOrg() de app-mylife.js ; l'état "Organiser" est lu dans le HTML de la version d'avant.
   Fond : blancs nuancés, sans les fleurs du marbre (seulement sur cette page). Polices : Cormorant Garamond (année), Great Vibes (titre) et Allura (légendes, bouton) dans index.html.
   Tout est dans un try/catch. */
(function(){
  try{
    if(typeof visionPage==='undefined'||typeof isPast==='undefined')return;
    var _vp=visionPage;
    var G='linear-gradient(135deg,#fff 0%,#d9d8d6 42%,#fbfbfa 65%,#c2c1bf 100%) border-box';
    var css='#view.dmv:has(.dbd){background:linear-gradient(180deg,#fbfaf9,#f1f0ee 60%,#eae9e7)!important}'
     +'.dbd{padding:6px 2px 24px;color:#4a484b}'
     +'.dbd .g{position:relative;border:2px solid transparent;background:radial-gradient(ellipse 60% 28% at 50% 6%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#fff,#f7f6f4 60%,#ecebe9) padding-box,'+G+';box-shadow:inset 0 2px 0 #fff,inset 0 -8px 10px -8px rgba(150,148,146,.3),0 9px 12px -8px rgba(82,81,86,.32)}'
     +'.dbd .gd{position:relative;border:2px solid transparent;color:#fff;background:radial-gradient(ellipse 60% 28% at 50% 6%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 52%) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124) padding-box,'+G+';box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -8px 10px -6px rgba(0,0,0,.7),0 10px 14px -8px rgba(0,0,0,.6)}'
     +'.dbd .shine{overflow:hidden}'
     +'.dbd .shine::before{content:"";position:absolute;left:0;right:0;top:0;height:50%;border-radius:999px 999px 60% 60%/999px 999px 14px 14px;pointer-events:none;background:linear-gradient(180deg,#fff 0%,rgba(255,255,255,.7) 60%,rgba(255,255,255,.15) 100%);border-bottom:1px solid #fff}'
     +'.dbd .shine::after{content:"";position:absolute;top:-40%;bottom:-40%;left:24%;width:11%;transform:rotate(24deg);pointer-events:none;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85),rgba(255,255,255,0))}'
     +'.dbd .shine>*{position:relative;z-index:1}'
     +'.dbd h1.dbt{margin:0;padding:2px 0 6px;text-align:center;font:400 clamp(46px,13vw,58px)/1.1 "Great Vibes","Allura",cursive;letter-spacing:0;text-shadow:none;background:linear-gradient(135deg,#2a292b,#707072 55%,#39393b)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;-webkit-text-fill-color:transparent;filter:drop-shadow(0 2px 1px rgba(255,255,255,.9))}'
     +'.dbd .dbo{display:flex;align-items:center;justify-content:center;gap:10px;margin:6px auto 14px;width:84%}.dbd .dbo i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#a8a6a8)}.dbd .dbo i+svg+i{background:linear-gradient(90deg,#a8a6a8,transparent)}'
     +'.dbd .dbtop{display:flex;align-items:center;justify-content:center;position:relative;margin-bottom:14px;min-height:46px}'
     +'.dbd .dbyr{border-radius:999px;padding:10px 38px;font:400 21px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.28em;text-indent:.28em;color:#4a484b;cursor:default}'
     +'.dbd .dbog{position:absolute;right:0;top:0;width:46px;height:46px;border-radius:50%;padding:0;display:flex;align-items:center;justify-content:center;color:#4a484b;cursor:pointer}.dbd .dbog.gd{color:#fff}'
     +'.dbd .dbg{display:grid;grid-template-columns:1fr 1fr;gap:30px 16px;padding:16px 0 8px;align-items:start}'
     +'.dbd .pol{position:relative;margin:0;padding:11px 11px 0;border-radius:4px;background:linear-gradient(180deg,#fdfcfb,#f4f2ef);box-shadow:0 16px 20px -12px rgba(57,57,59,.5),0 2px 4px rgba(57,57,59,.14)}'
     +'.dbd .pol .tp{position:absolute;top:-12px;left:50%;width:84px;height:24px;margin-left:-42px;transform:rotate(-2deg);background:linear-gradient(180deg,rgba(255,255,255,.75),rgba(238,236,233,.6));border:1px solid rgba(255,255,255,.9);box-shadow:0 2px 4px rgba(57,57,59,.14);z-index:2}'
     +'.dbd .ph{position:relative;overflow:hidden;border-radius:2px}'
     +'.dbd .pol img{display:block;width:100%!important;aspect-ratio:1/.96!important;object-fit:cover;filter:saturate(.86) contrast(.95) brightness(1.05) sepia(.1)}'
     +'.dbd .ph::after{content:"";position:absolute;left:0;right:0;top:0;bottom:0;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,rgba(255,255,255,0) 55%,rgba(240,236,232,.35) 100%),linear-gradient(180deg,rgba(255,255,255,.22),rgba(255,255,255,0) 40%,rgba(235,230,226,.18))}'
     +'.dbd textarea.cap{display:block;width:100%;border:0;background:none;outline:none;resize:none;overflow:hidden;text-align:center;font:400 30px/1.05 Allura,cursive;color:#525156;padding:9px 2px 11px;min-height:1.9em;white-space:pre-wrap}'
     +'.dbd .pol .vx{top:6px;right:6px;width:22px;height:22px;font-size:10px;z-index:3;background:rgba(255,255,255,.9);box-shadow:0 3px 6px -3px rgba(57,57,59,.5)}'
     +'.dbd .pol.vbo .vx{display:none}'
     +'.dbd .vbar button{color:#4a484b}'
     +'.dbd .pol.add{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:190px;padding:0;border:2px dashed #b5b3b4;background:rgba(255,255,255,.55);box-shadow:none;border-radius:6px;color:#707072;transform:rotate(1deg)}'
     +'.dbd .pol.add span{font:300 44px/1 Georgia,serif}.dbd .pol.add small{margin-top:6px;font:500 10px Montserrat,sans-serif;letter-spacing:.2em;text-transform:uppercase}'
     +'.dbd .dbk{display:flex;align-items:center;justify-content:center;gap:14px;width:86%;margin:22px auto 4px;border-radius:999px;padding:12px 18px;cursor:pointer;font:400 34px/1 Allura,cursive;color:#4a484b;text-shadow:0 1px 0 #fff}'
     +'.dbd .dbk i{width:30px;height:1px;background:#a8a6a8}.dbd .dbh{display:block;margin:6px auto 0}'
     +'.dbd .dbs{margin-top:26px;text-align:center}.dbd .dbs h3{margin:0;font:400 42px/1.1 Allura,cursive;color:#4a484b;text-shadow:0 1px 0 #fff}'
     +'.dbd .dbp{display:block;width:100%;min-height:120px;margin-top:8px;border-radius:18px;padding:14px 18px;font:400 16.5px/1.7 Lora,Georgia,serif;color:#39393b!important;-webkit-text-fill-color:#39393b;caret-color:#895a64;resize:none;overflow:hidden;outline:none;'
     +'background:radial-gradient(ellipse 60% 20% at 50% 4%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#fff,#f7f6f4) padding-box,'+G+'!important;border:2px solid transparent!important;box-shadow:inset 0 2px 0 #fff,0 10px 14px -10px rgba(82,81,86,.4)}'
     +'.dbd .dbw{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0 12px}'
     +'.dbd .dbw .wd{border-radius:999px;padding:7px 16px;font:400 26px/1.1 Allura,cursive;color:#4a484b}.dbd .dbw .wd i{font:normal 10px Montserrat,sans-serif;margin-left:9px;color:#929093;cursor:pointer}'
     +'.dbd .dbad{display:flex;gap:8px;align-items:center}.dbd .dbad .in{flex:1;min-width:0;display:flex;border-radius:16px;padding:0 14px}'
     +'.dbd .dbad input{flex:1;min-width:0;border:0!important;background:none!important;outline:none;padding:13px 0;font:italic 15px Lora,Georgia,serif;color:#4a484b;border-radius:0}'
     +'.dbd .dbad .pl{flex:0 0 48px;width:48px;height:48px;border-radius:50%;font-size:28px;line-height:1;padding:0;cursor:pointer}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var HEART='<svg class="dbh" width="22" height="20" viewBox="0 0 24 22" fill="none" stroke="#a86a76" stroke-width="1.5" stroke-linecap="round"><path d="M12 20C4 14 2 9 5 5.500 7.500 3 11 4 12 7 13 4 16.500 3 19 5.500 22 9 20 14 12 20Z"/></svg>';
    var HEART2=HEART.replace(' class="dbh" width="22" height="20"',' width="22" height="20"');
    var ORG='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 20V5M4.500 8.500L8 5l3.500 3.500"/><path d="M16 4v15M12.500 15.500L16 19l3.500-3.500"/></svg>';
    var R=[-2,1.6,-1.2,2,-1.6,1.1];
    visionPage=function(){
      var h=_vp();
      if(isPast())return h;
      var org=/class="ptob on"/.test(h),n=(VB&&VB.p)?VB.p.length:0;
      var o='<div class="dbd"><h1 class="dbt">Dream board</h1><div class="dbo"><i></i>'+HEART2+'<i></i></div>';
      o+='<div class="dbtop"><div class="dbyr g shine"><span>2027</span></div>'+(n>1?'<button class="dbog '+(org?'gd':'g')+' shine" aria-label="Organiser" onclick="vbOrg()">'+ORG+'</button>':'')+'</div>';
      o+='<div class="dbg">';
      (VB.p||[]).forEach(function(p,i){
        o+='<figure class="pol'+(org?' vbo':'')+'" style="--r:'+R[i%6]+'deg;--d:'+(i%8*70)+'ms"><i class="tp"></i><div class="ph"><img src="'+p.s+'" alt=""></div>'
          +'<textarea class="cap" rows="1" placeholder="Légende…" oninput="vbCap('+i+',this.value);capGrow(this)">'+esc(p.c||'')+'</textarea><button class="vx" onclick="vbDel('+i+')">✕</button>'
          +(org?'<div class="vbar"><button aria-label="Avant" onclick="event.stopPropagation();vbMv('+i+',-1)">\u2039</button><button aria-label="Après" onclick="event.stopPropagation();vbMv('+i+',1)">\u203A</button></div>':'')+'</figure>';
      });
      o+='<label class="pol add" style="--r:1deg"><span>+</span><small>Ajouter des photos</small><input type="file" accept="image/*" multiple hidden onchange="vbAdd(this)"></label></div>';
      o+='<button class="dbk g shine" onclick="blOpen()"><i></i><span>Bucket list</span><i></i></button>'+HEART;
      o+='<div class="dbs"><h3>Mes intentions</h3></div><textarea class="vbtx ag dbp" placeholder="Décris la vie que tu crées : tes rêves, tes valeurs, ce que tu veux ressentir…" oninput="vbT(this.value)">'+esc(VB.t||'')+'</textarea>';
      o+='<div class="dbs"><h3>Mes mots</h3></div><div class="dbw">'+(VB.w||[]).map(function(w,i){return '<span class="wd g">'+esc(w)+'<i onclick="vbWDel('+i+')">✕</i></span>'}).join('')+'</div>';
      o+='<div class="dbad"><label class="in g"><input id="vbw" placeholder="Un mot qui t’inspire…" onkeydown="if(event.key===\'Enter\')vbWAdd()"></label><button class="pl gd" aria-label="Ajouter" onclick="vbWAdd()">+</button></div>';
      return o+'</div>';
    };
    try{render()}catch(e){}
  }catch(e){console.warn('app-dream.js ignoré :',e)}
})();
