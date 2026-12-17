/* v107 : page du code (app-cover.js) : les ronds remplis du code passent du vieux rose au charcoal (dégradé + reflet).
   Fichier à part : app-cover.js n'est pas modifié. Chargé en dernier (après app-memlock.js). */
(function(){
  var st=document.createElement('style');
  st.textContent='#cvr .dot{background:radial-gradient(circle at 35% 30%,#6b6a6d,#222124)!important;box-shadow:0 .3cqw .8cqw rgba(20,20,22,.5),inset 0 .25cqw .35cqw rgba(255,255,255,.2)!important}'
   +'#cvr .dot::after{content:"";position:absolute;left:24%;top:14%;width:36%;height:22%;border-radius:50%;background:rgba(255,255,255,.38);transform:rotate(-28deg)}';
  document.head.appendChild(st);
})();
