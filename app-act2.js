/* v108 : activité Pranayama (code 'pr', après Méditation) + nouvelle disposition des icônes de l'accueil :
   ligne 1 : Entraînement, Marche, Planche, Trampoline, Aqua
   ligne 2 : Yoga, Méditation, Pranayama, Étirement, Espagnol
   ligne 3 : 60 min seule
   Pour changer l'ordre ou les lignes : modifier ROWS ci-dessous (codes des activités). Une activité absente de ROWS est ajoutée à la dernière ligne.
   Chargé en dernier (après app-cover2.js). Tout est dans un try/catch. */
(function(){
  try{
    if(typeof ACTH==='undefined'||typeof ACT==='undefined'||typeof WST==='undefined'||typeof actIcon==='undefined'||typeof actRows==='undefined'||typeof actBtn==='undefined')return;
    ACTIMG.pr='img-act-pr.webp';
    function ins(arr,item){
      if(arr.some(function(a){return a[0]==='pr'}))return;
      var i=arr.length;for(var k=0;k<arr.length;k++){if(arr[k][0]==='mx'){i=k+1;break}}
      arr.splice(i,0,item);
    }
    var tag='<img class="pkm aci" src="'+ACTIMG.pr+'" alt="">';
    ins(ACT,['pr',tag,'Pranayama']);
    ins(WST,['pr',tag,'Pranayama']);
    ins(ACTH,['pr','IMG:pr','Pranayama']);
    var _ai=actIcon;
    actIcon=function(a){
      if(a&&a[1]==='IMG:pr')return '<img class="pl2" src="'+ACTIMG.pr+'" alt="Pranayama">';
      return _ai(a);
    };
    var ROWS=[['fx','wx','px','tp','aq'],['yx','mx','pr','et','sx'],['hr']];
    var _ar=actRows;
    actRows=function(D){
      if(typeof acl!=='undefined'&&acl==='strip')return _ar(D);
      var by={},used={};
      ACTH.forEach(function(a){by[a[0]]=a});
      var rows=ROWS.map(function(r){return r.map(function(c){used[c]=1;return by[c]}).filter(Boolean)});
      var rest=ACTH.filter(function(a){return !used[a[0]]});
      if(rest.length)rows[rows.length-1]=rows[rows.length-1].concat(rest);
      return '<div class="act">'+rows.filter(function(r){return r.length}).map(function(r){
        return '<div class="actr">'+r.map(function(a){return actBtn(a,D,true)}).join('')+'</div>';
      }).join('')+'</div>';
    };
    try{render()}catch(e){}
  }catch(e){console.warn('app-act2.js ignoré :',e)}
})();
