/* v100 : activité "60 min" (code 'hr') à côté d'Espagnol (Pura Vida), sur l'accueil, la page du jour et la semaine.
   Quand elle est cochée, le point du jour dans "Cette semaine" prend la couleur la plus foncée (e5), peu importe les autres activités.
   Chargé en dernier (après app-crystals.js). Tout est dans un try/catch. */
(function(){
  try{
    if(typeof ACTH==='undefined'||typeof ACT==='undefined'||typeof WST==='undefined'||typeof actIcon==='undefined')return;
    ACTIMG.hr='img-act-60.webp';
    function ins(arr,item){
      if(arr.some(function(a){return a[0]==='hr'}))return;
      var i=arr.length;for(var k=0;k<arr.length;k++){if(arr[k][0]==='sx'){i=k+1;break}}
      arr.splice(i,0,item);
    }
    var tag='<img class="pkm aci" src="'+ACTIMG.hr+'" alt="">';
    ins(ACT,['hr',tag,'60 min']);
    ins(WST,['hr',tag,'60 min']);
    ins(ACTH,['hr','IMG:hr','60 min']);
    var _ai=actIcon;
    actIcon=function(a){
      if(a&&a[1]==='IMG:hr')return '<img class="pl2" src="'+ACTIMG.hr+'" alt="60 min">';
      return _ai(a);
    };
    var _hp=homePage;
    homePage=function(){
      var h=_hp();
      try{
        var tpl=document.createElement('template');tpl.innerHTML=h;
        var cache={};
        Array.prototype.forEach.call(tpl.content.querySelectorAll('.wks .wkc'),function(b){
          var m=/homeDay\((\d+),(\d+),(\d+)\)/.exec(b.getAttribute('onclick')||'');
          if(!m)return;
          var y=+m[1],mo=+m[2],d=+m[3],dow=new Date(y,mo,d).getDay(),k='agw-'+iso(new Date(y,mo,d-dow));
          if(!(k in cache)){try{cache[k]=JSON.parse(localStorage.getItem(k))}catch(e){cache[k]=null}}
          var W=cache[k];
          if(!(W&&W.c&&W.c['hr'+dow]))return;
          var w=b.querySelector('.wdt');
          if(!w){w=document.createElement('span');w.className='wdt';b.appendChild(w)}
          var dot=w.querySelector('i.ex');
          if(!dot){dot=document.createElement('i');w.appendChild(dot)}
          dot.className='ex e5';
        });
        return tpl.innerHTML;
      }catch(e){return h}
    };
    try{render()}catch(e){}
  }catch(e){console.warn('app-act60.js ignoré :',e)}
})();
