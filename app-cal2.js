/* v75 : calendrier en pastilles vitrees pastel, type "Border run", demi-lune des pleines lunes,
   page du mois : Objectifs du mois et Dates importantes en cartes charbon (comme la page Semaine).
   Charge en dernier. Ne change aucune police. */
(function(){
  /* ---------- 1. Couleurs des pastilles ---------- */
  var COL={beach:'#aae6ef',drink:'#f6eaaa',arr:'#4a494d',dep:'#7b7a80',border:'#b9e3bb',cake:'#d9709f',family:'#f5dade',dog:'#e7bbc3',cat:'#f3e0e2',other:'#eccdd2',mark:'#d7a6af'};
  Object.keys(COL).forEach(function(k){PLC[k]=COL[k]});
  if(PLO.indexOf('border')<0)PLO.splice(PLO.indexOf('beach'),0,'border');
  var DARK={arr:1,dep:1,cake:1,mark:1};
  var MOON='<svg class="mo" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 14.5A9 9 0 1 1 9.5 3.5a7.2 7.2 0 0 0 11 11z" fill="#1f1f21"/></svg>';
  var mnOn=false;
  plHtml=function(d,set){
    var ts=PLO.filter(function(k){return set[k]}),face=mnOn?MOON:d;
    if(!ts.length)return mnOn?'<span class="mn">'+MOON+'</span>':String(d);
    var cs=ts.map(function(k){return PLC[k]}),bg;
    if(cs.length===1)bg='linear-gradient('+cs[0]+','+cs[0]+')';
    else{var n=cs.length,a=[],i;for(i=0;i<n;i++)a.push(cs[i]+' '+(i*100/n)+'% '+((i+1)*100/n)+'%');bg='conic-gradient(from 0deg,'+a.join(',')+')'}
    return '<span class="pl'+(ts.length===1&&DARK[ts[0]]?' pm':'')+'" style="--pbg:'+bg+'">'+face+'</span>';
  };
  /* pleine lune : le numero est remplace par une demi-lune noire */
  var _tdg=tdg,_dg=dg;
  tdg=function(o,d,y,m){mnOn=!!FM[y+'-'+(m+1)+'-'+d];var r=_tdg(o,d,y,m);mnOn=false;return r};
  dg=function(dates,d){mnOn=!!FM[cy+'-'+(cm+1)+'-'+d];var r=_dg(dates,d);mnOn=false;return r};

  /* ---------- 2. Type "Border run" ---------- */
  PLC.border=COL.border;
  var iF=-1;KO.forEach(function(o,i){if(o[0]==='family')iF=i});
  if(!KO.some(function(o){return o[0]==='border'}))KO.splice(iF<0?KO.length-1:iF,0,['border','\ud83d\udec2 Border run','Border run']);
  var _dl=dlbl;
  dlbl=function(k,t){
    if(k==='border'){var n=(t||'').toLowerCase();return n.indexOf('border')===0?'':'<em class="dlb">Border run</em> '}
    return _dl(k,t);
  };
  DTL.border=['Border run','\ud83d\udec2','#b9e3bb','#f4fbf4'];
  DTL.drink[2]='#f6eaaa';DTL.cake[2]='#d9709f';DTL.arr[2]='#4a494d';DTL.dep[2]='#7b7a80';
  var _yr=yrHTML;
  yrHTML=function(){return _yr().replace('<span class="chip">border ','<span class="chip">\ud83d\udec2 border run ')};

  /* ---------- 3. Legende et recherche ---------- */
  legend=function(){
    var L=[['beach','Plage'],['drink','Kombucha'],['arr','Arriv\u00e9e'],['dep','D\u00e9part'],['border','Border run'],['cake','Anniversaire'],['family','Famille'],['dog','Chien'],['cat','Chat'],['other','Autre'],['mark','Marqu\u00e9e']];
    return '<div class="lgd">'+L.map(function(x){return '<span><i style="background:'+PLC[x[0]]+'"></i>'+x[1]+'</span>'}).join('')+'<span><i class="lmn">'+MOON+'</i>Pleine lune</span></div>';
  };
  var _sr=srHTML;
  srHTML=function(){
    var h=_sr();
    return h.replace(/(<button class="[^"]*" onclick="srT\('other'\)">)/,'<button class="'+(srType==='border'?'on':'')+'" onclick="srT(\'border\')"><i style="background:'+PLC.border+'"></i>Border run</button>$1');
  };

  /* ---------- 4. Page du mois : cartes charbon ---------- */
  var _ds=datesSec;
  datesSec=function(){return '<div class="mcd">'+_ds()+'</div>'};

  var G='linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box';
  var GD='radial-gradient(ellipse 60% 28% at 50% 6%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,radial-gradient(circle at 90% 12%,#fff 0 1.5px,rgba(255,255,255,0) 12px) padding-box,linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 48%,rgba(255,255,255,0) 52%) padding-box,linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.28) 42%,rgba(255,255,255,0) 54%) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 52%,#222124) padding-box,'+G;
  var SD='inset 0 2px 0 rgba(255,255,255,.5),inset 0 -10px 12px -8px rgba(0,0,0,.7),0 10px 14px -8px rgba(0,0,0,.6)';
  var CARD='position:relative;margin:26px 6px 22px!important;padding:12px 14px 8px!important;border:2.5px solid transparent!important;border-radius:22px!important;transform:none!important;overflow:visible;color:#fff;'
   +'background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0) 40%) padding-box,linear-gradient(165deg,#5a595c,#39393b 55%,#27262a) padding-box,'+G+'!important;'
   +'box-shadow:0 22px 30px -16px rgba(0,0,0,.6),0 4px 8px -3px rgba(0,0,0,.25),inset 0 2px 0 rgba(255,255,255,.12)!important}';
  var TAPE='{content:"";position:absolute;left:50%;top:-14px;right:auto;bottom:auto;width:90px;height:22px;margin-left:-45px;background:rgba(255,255,255,.3);border-radius:0;transform:rotate(-2deg);box-shadow:0 1px 3px rgba(0,0,0,.25)}';
  var P='.postit.mpi',M='.mcd';
  function card(S){
    return S+'{'+CARD
     +S+'::after'+TAPE
     +S+' .tape{display:none}'
     +S+' section.b{background:none;border:0;box-shadow:none;padding:0;margin:0}'
     +S+' h3.sc{margin:0 -6px 8px!important;padding:9px 16px!important;border:2px solid transparent;border-radius:16px;line-height:1.2;color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.55);background:'+GD+';box-shadow:'+SD+'}'
     +S+' .it{border-bottom:1px solid rgba(255,255,255,.2)!important;color:#fff}'
     +S+' .it span{color:#fff}'
     +S+' .it.x span{color:rgba(255,255,255,.5);text-decoration:none}'
     +S+' .ck{color:#fff}'
     +S+' .rm{color:rgba(255,255,255,.55)}'
     +S+' .ad input{background:rgba(255,255,255,.14)!important;border:0!important;color:#fff!important;-webkit-text-fill-color:#fff!important}'
     +S+' .ad input::placeholder{color:rgba(255,255,255,.6);-webkit-text-fill-color:rgba(255,255,255,.6)}'
     +S+' .ad button{background:rgba(255,255,255,.9)!important;color:#39393b!important}'
     +S+' .dlb{color:#e8ced1}'
     +S+' .kb{background:rgba(255,255,255,.12);border-color:rgba(255,255,255,.3);color:#fff}'
     +S+' .kb.on{background:rgba(255,255,255,.92);border-color:#fff;color:#39393b;font-weight:600}';
  }
  var css=card(P)+card(M);
  /* pastilles des dates importantes (liste) : meme palette, verre bombe */
  var K={cake:'#d9709f',drink:'#f6eaaa',arr:'#4a494d',dep:'#7b7a80',border:'#b9e3bb',family:'#f5dade',dog:'#e7bbc3',cat:'#f3e0e2',other:'#eccdd2',leaf:'#eccdd2'};
  Object.keys(K).forEach(function(k){css+=M+' .dd.kk.k-'+k+'{--c:'+K[k]+';color:'+(DARK[k]?'#fff':'#39393b')+'!important}'});
  css+=M+' .dd.kk{border:0!important;border-radius:50%!important;width:36px!important;min-width:36px;height:36px!important;line-height:36px!important;font-weight:700;text-shadow:0 1px 0 rgba(255,255,255,.6);'
   +'background:radial-gradient(ellipse 70% 36% at 50% 13%,rgba(255,255,255,.95),rgba(255,255,255,0)),radial-gradient(circle at 30% 22%,rgba(255,255,255,.95) 0 2px,rgba(255,255,255,0) 9px),linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0) 52%),var(--c)!important;'
   +'box-shadow:inset 0 -5px 7px -3px rgba(57,57,59,.25),inset 0 0 0 1px rgba(255,255,255,.55),0 5px 8px -4px rgba(0,0,0,.5)!important}'
   +M+' .dd.kk.k-arr,'+M+' .dd.kk.k-dep,'+M+' .dd.kk.k-cake{text-shadow:0 1px 2px rgba(0,0,0,.35)}'
   +'.ub.k-border{border:0;border-radius:50%;background:#b9e3bb;color:#39393b}';
  /* ---------- 5. Pastilles du calendrier : verre bombe ---------- */
  css+='html[data-pl] .pl{text-shadow:0 1px 0 rgba(255,255,255,.75);'
   +'background:radial-gradient(ellipse 70% 36% at 50% 13%,rgba(255,255,255,.95),rgba(255,255,255,0)),radial-gradient(circle at 30% 22%,rgba(255,255,255,.95) 0 2px,rgba(255,255,255,0) 9px),linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,0) 52%),var(--pbg);'
   +'box-shadow:inset 0 -5px 7px -3px rgba(57,57,59,.25),inset 0 0 0 1px rgba(255,255,255,.55),0 5px 8px -4px rgba(57,57,59,.45)}'
   +'html[data-pl] .pl.pm{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.35)}'
   +'.pl svg.mo{width:62%;height:62%;display:block}'
   +'.mn{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px}.mn svg.mo{width:20px;height:20px;display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.3))}'
   +'.yv .grid .m .mn{width:23px;height:23px}.yv .grid .m .mn svg.mo{width:16px;height:16px}'
   +'.lgd i{box-shadow:inset 0 -2px 3px rgba(57,57,59,.25),inset 0 0 0 1px rgba(255,255,255,.6)}'
   +'.lgd i.lmn{background:none!important;box-shadow:none;width:14px;height:14px}.lgd i.lmn svg{width:14px;height:14px;display:block}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  try{render()}catch(e){}
})();

/* ---------- v76 : Repas de la semaine, statistiques (activites plus grosses, plage cyan) ---------- */
(function(){
  var css='#mlsheet .mlsec h6{display:block;margin:16px 0 6px;padding:8px 16px;border:2px solid transparent;border-radius:15px;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.55);'
   +'background:radial-gradient(ellipse 60% 28% at 50% 6%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,radial-gradient(circle at 92% 12%,#fff 0 1.5px,rgba(255,255,255,0) 11px) padding-box,linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 48%,rgba(255,255,255,0) 52%) padding-box,linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.28) 42%,rgba(255,255,255,0) 54%) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 52%,#222124) padding-box,linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box;'
   +'box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -9px 11px -8px rgba(0,0,0,.7),0 9px 13px -8px rgba(0,0,0,.55)}'
   /* activites : icones plus grosses */
   +'#ovl .yr{gap:12px;margin:14px 0 2px}'
   +'#ovl .yr b{flex:0 0 52px;width:52px;height:52px;display:flex;align-items:center;justify-content:center;font-size:30px;line-height:1}'
   +'#ovl .yr b img{width:48px;height:48px;object-fit:contain;border-radius:50%;display:block}'
   +'#ovl .ysm{margin:0 0 8px 64px}'
   /* plage : barres en bleu cyan */
   +'#ovl .ysp:not(.mkst) .ysb i{background:linear-gradient(180deg,#bdeef5,#8fdde8)}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();

/* ---------- v77 + v114 : statistiques du temps en ronds de couleur (palette pastel), Etoile = rond indigo avec etoile claire (les icones meteo ne changent pas ailleurs) ---------- */
(function(){
  var STAR='#1f2a5c',STARL='#f5e6a8';
  /* 0 Ensoleille, 1 Peu nuageux, 2 Nuageux, 3 Soleil et pluie, 4 Pluie, 5 Orage, 6 Etoile */
  var WXD=['#e2b22a','#f3dd8b','#cfcfd6','#9ad4c0','#7fb2e5','#4b4a4f',STAR];
  /* barres de l'annee et legende : memes couleurs */
  WXD.forEach(function(c,i){WXC[i]=c});
  var PTS='12,1.8 14.9,8.6 22.3,9.2 16.7,14 18.4,21.2 12,17.4 5.6,21.2 7.3,14 1.7,9.2 9.1,8.6';
  var STARSVG='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><polygon points="'+PTS+'" fill="'+STARL+'" stroke="'+STARL+'" stroke-width=".6" stroke-linejoin="round"/></svg>';
  var _st=wxStatsHTML;
  wxStatsHTML=function(y){
    var o=wxTile;
    wxTile=function(v){
      if(v<0)return '<span class="wxs e"></span>';
      if(v===6)return '<span class="wxs wxd wxst" style="--c:'+STAR+'" title="'+WXL[v]+'">'+STARSVG+'</span>';
      return '<span class="wxs wxd" style="--c:'+WXD[v]+'" title="'+WXL[v]+'"></span>';
    };
    try{return _st(y)}finally{wxTile=o}
  };
  /* legende : la 7e pastille (Etoile) devient un rond indigo avec une etoile claire */
  function fixLeg(){
    var l=document.querySelectorAll('#ovl .wxlg i');
    for(var i=6;i<l.length;i+=7){if(!l[i].classList.contains('wxstl'))l[i].classList.add('wxstl')}
  }
  try{new MutationObserver(fixLeg).observe(document.body,{childList:true,subtree:true})}catch(e){}
  var LGURL="url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><circle cx='12' cy='12' r='12' fill='%231f2a5c'/><polygon points='"+PTS+"' transform='translate(12 12) scale(.72) translate(-12 -12)' fill='%23f5e6a8'/></svg>\")";
  var css='.wxs.wxd{border:0;background:radial-gradient(ellipse 70% 36% at 50% 13%,rgba(255,255,255,.9),rgba(255,255,255,0)),radial-gradient(circle at 30% 22%,rgba(255,255,255,.95) 0 1.5px,rgba(255,255,255,0) 7px),linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 52%),var(--c);box-shadow:inset 0 -4px 6px -3px rgba(57,57,59,.3),inset 0 0 0 1px rgba(255,255,255,.55),0 3px 5px -2px rgba(57,57,59,.4)}'
   +'.wxs.wxd.wxst{display:flex;align-items:center;justify-content:center}'
   +'.wxs.wxd.wxst svg{display:block;width:64%;height:64%}'
   +'#ovl .wxcd .wxs{width:21px;height:21px}'
   +'#ovl .wxr .wxs{width:24px;height:24px}'
   +'#ovl .wxlg i{width:12px;height:12px;box-shadow:inset 0 -2px 3px rgba(57,57,59,.3),inset 0 0 0 1px rgba(255,255,255,.55)}'
   +'#ovl .wxlg i.wxstl{width:14px;height:14px;border-radius:50%!important;box-shadow:0 1px 2px rgba(57,57,59,.35)!important;background:'+LGURL+' center/contain no-repeat!important}'
   +'#ovl .wxbh .col i{box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
})();
