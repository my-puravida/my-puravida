/* v101 : accueil : la note "Pleine lune" est retirée, l'écriture de la marée est plus grande.
   Chargé en dernier (après app-act60.js). Tout est dans un try/catch. */
(function(){
  try{
    var _hp=homePage;
    homePage=function(){
      var h=_hp();
      try{
        var tpl=document.createElement('template');tpl.innerHTML=h;
        Array.prototype.forEach.call(tpl.content.querySelectorAll('.fc-c span'),function(s){
          if(/\ud83c\udf15|Pleine lune/i.test(s.textContent))s.parentNode.removeChild(s);
        });
        return tpl.innerHTML;
      }catch(e){return h}
    };
    var st=document.createElement('style');
    st.textContent='.fc-c span{font-size:19px!important;line-height:1.3!important;padding:11px 26px!important}';
    document.head.appendChild(st);
    try{render()}catch(e){}
  }catch(e){console.warn('app-home2.js ignoré :',e)}
})();
