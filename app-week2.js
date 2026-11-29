/* Page Semaine (v74) : carte Objectifs en charbon, bandeaux vitres bombes, une ligne a la fois, bande sans points.
   Charge en dernier. Ne change aucune police. */
(function(){
  /* 1. Priorites et objectifs : une seule ligne vide visible, Entree en ajoute une (5 lignes au maximum) */
  rows=function(p,n,sh){
    var last=-1,s='',k,t=(cw&&cw.t)||{};
    for(k=0;k<n;k++)if((t[p+k]||'').trim())last=k;
    for(k=0;k<n;k++)s+=wl(p+k,sh).replace('class="wl"','class="wl'+(k>last+1?' wh':'')+'"');
    return s;
  };
  document.addEventListener('keydown',function(e){
    if(e.key!=='Enter')return;
    var i=e.target;
    if(!i||!i.classList||!i.classList.contains('wi'))return;
    var w=i.closest('.wl');
    if(!w||!w.closest('.dc,.postit'))return;
    e.preventDefault();
    var n=w.nextElementSibling;
    if(n&&n.classList.contains('wl')){n.classList.remove('wh');var f=n.querySelector('.wi');if(f)f.focus()}
  });

  /* 2. Bande de la semaine : plus de points, on garde la fourchette des repas */
  wkOverview=function(){
    var h='<div class="wov">';
    for(var i=0;i<7;i++){
      var dd=new Date(wd.getFullYear(),wd.getMonth(),wd.getDate()+i);
      h+='<button class="wod'+(isTodayD(dd)?' today':'')+'" onclick="wGo('+i+')"><small>'+DN[i].charAt(0)+'</small><b>'+dd.getDate()+'</b><span class="wmk">'+(mealHas(i)?MEALSVG:'')+'</span></button>';
    }
    return h+'</div>';
  };

  /* 3. Carte des objectifs : classe wk2 */
  var _wp=weekPage;
  weekPage=function(){return _wp().replace('<div class="postit wkpi">','<div class="postit wkpi wk2">')};

  /* 4. Styles */
  var G='linear-gradient(135deg,#f8e8e1,#c99a8f 45%,#f2dad2 70%,#b98d84) border-box';
  var GL='radial-gradient(ellipse 60% 30% at 50% 6%,#fff,rgba(255,255,255,0)) padding-box,radial-gradient(circle at 90% 14%,#fff 0 1.5px,rgba(255,255,255,0) 11px) padding-box,linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.4) 46%,rgba(255,255,255,0) 52%) padding-box,linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.8) 42%,rgba(255,255,255,0) 54%) padding-box,linear-gradient(180deg,#fff,#f1efee 60%,#e0dcdb) padding-box,'+G;
  var GD='radial-gradient(ellipse 60% 28% at 50% 6%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,radial-gradient(circle at 90% 12%,#fff 0 1.5px,rgba(255,255,255,0) 12px) padding-box,linear-gradient(180deg,rgba(255,255,255,.4),rgba(255,255,255,.08) 48%,rgba(255,255,255,0) 52%) padding-box,linear-gradient(115deg,rgba(255,255,255,0) 30%,rgba(255,255,255,.28) 42%,rgba(255,255,255,0) 54%) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 52%,#222124) padding-box,'+G;
  var SL='inset 0 2px 0 #fff,inset 0 -9px 11px -8px rgba(110,96,92,.4),0 9px 13px -8px rgba(82,81,86,.45)';
  var SD='inset 0 2px 0 rgba(255,255,255,.5),inset 0 -10px 12px -8px rgba(0,0,0,.7),0 10px 14px -8px rgba(0,0,0,.6)';
  var D='.dc[class*="dcv"][id]',P='.postit.wkpi.wk2';
  var css=''
   +'.wl.wh{display:none!important}'
   /* tache terminee : texte plus pale, sans barre */
   +'.wl .wc.on+.wi{color:#b5b3b4!important;-webkit-text-fill-color:#b5b3b4!important;text-decoration:none!important}'
   +P+' .wl .wc.on+.wi{color:rgba(255,255,255,.5)!important;-webkit-text-fill-color:rgba(255,255,255,.5)!important}'
   /* bandeaux des jours : verre bombe, seulement le titre */
   +D+' .dl{margin:8px 8px 0!important;border:2px solid transparent!important;border-radius:16px!important;color:#39393b!important;text-shadow:0 1px 0 #fff!important;background:'+GL+'!important;box-shadow:'+SL+'!important}'
   +D+' .dl .dlr i{color:#ac727e!important;text-shadow:none!important}'
   +D+'.today .dl{color:#fff!important;text-shadow:0 1px 2px rgba(0,0,0,.55)!important;background:'+GD+'!important;box-shadow:'+SD+'!important}'
   +D+'.today .dl .dlr i{color:#e8ced1!important}'
   /* carte des objectifs : charbon, titre en verre bombe */
   +P+'{margin:22px 6px!important;padding:12px 14px 8px!important;border:2.5px solid transparent!important;border-radius:22px!important;transform:none!important;overflow:visible;'
   +'background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0) 40%) padding-box,linear-gradient(165deg,#5a595c,#39393b 55%,#27262a) padding-box,'+G+'!important;'
   +'box-shadow:0 22px 30px -16px rgba(0,0,0,.6),0 4px 8px -3px rgba(0,0,0,.25),inset 0 2px 0 rgba(255,255,255,.12)!important}'
   +P+'::after{content:"";position:absolute;left:50%;top:-14px;right:auto;bottom:auto;width:90px;height:22px;margin-left:-45px;background:rgba(255,255,255,.3);border-radius:0;transform:rotate(-2deg);box-shadow:0 1px 3px rgba(0,0,0,.25)}'
   +P+' .tape{display:none}'
   +P+' h3{margin:0 -6px 8px!important;padding:9px 96px 9px 16px;border:2px solid transparent;border-radius:16px;line-height:1.2;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.55);background:'+GD+';box-shadow:'+SD+'}'
   +P+' .pico{top:14px!important;right:18px!important}'
   +P+' .pico .gof{width:34px;height:34px}'
   +P+' .wi{border-bottom-color:rgba(255,255,255,.2)!important}'
   +P+' .wc.on::after{border-color:#39393b}'
   /* bande de la semaine : verre bombe */
   +'.wov{border:2.5px solid transparent;border-radius:24px;padding:12px 6px;background:radial-gradient(ellipse 60% 20% at 50% 5%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.35) 46%,rgba(255,255,255,0) 52%) padding-box,linear-gradient(180deg,#fff,#f4f2f1 60%,#e8e5e4) padding-box,'+G+';box-shadow:inset 0 2px 0 #fff,inset 0 -12px 14px -10px rgba(110,96,92,.35),0 14px 20px -10px rgba(82,81,86,.45),0 3px 5px -2px rgba(82,81,86,.2)}'
   +'.wov .wod b{width:40px;height:40px;line-height:normal;display:flex;align-items:center;justify-content:center;border:2px solid transparent;color:#39393b;text-shadow:0 1px 0 #fff;background:radial-gradient(circle at 32% 20%,#fff 0 3px,rgba(255,255,255,0) 15px) padding-box,radial-gradient(ellipse 60% 28% at 50% 12%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#fff,#f1efee 58%,#ddd9d8) padding-box,'+G+';box-shadow:inset 0 -7px 9px -5px rgba(110,96,92,.4),0 7px 9px -5px rgba(82,81,86,.5)}'
   +'.wov .wod.today b{color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.55);background:radial-gradient(circle at 32% 20%,#fff 0 2px,rgba(255,255,255,0) 13px) padding-box,radial-gradient(ellipse 60% 28% at 50% 12%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124) padding-box,'+G+';box-shadow:inset 0 -8px 10px -5px rgba(0,0,0,.7),0 9px 12px -6px rgba(30,30,32,.75)}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  try{if(wk!==null)render()}catch(e){}
})();
