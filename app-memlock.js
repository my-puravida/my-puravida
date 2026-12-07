/* v104 : cadenas sur la page "Memories" (sous-onglet Memories : le tableau de photos des années précédentes).
   Même cadenas que le Dream board et My life, clé 'ag-plk' : {"mylife":1,"dream":1,"memories":1}.
   Verrouillé : plus d'ajout, de suppression, de déplacement ni de modification (photos, légendes, intentions, mots).
   Restent possibles : changer d'onglet, d'année et de sous-onglet, défiler, voir une photo en grand.
   Le cadenas est ajouté après chaque affichage par un MutationObserver sur #view (pas de dépendance à l'ordre des fichiers).
   Chargé en dernier (après app-home2.js). Tout est dans un try/catch. */
(function(){
  try{
    var KEY='ag-plk';
    function ld(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
    var OPEN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9.5" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.4-2.1"/></svg>';
    var CLOSED=OPEN.replace('M8 11V8a4 4 0 0 1 7.4-2.1','M8 11V8a4 4 0 0 1 8 0v3');
    window.memLock=function(){
      var v=document.getElementById('view'),o=ld();
      if(!o.memories){
        try{if(v&&v.querySelector('.ptor .ptob.on')&&window.vbOrg)window.vbOrg()}catch(e){}
        o.memories=1;
      }else delete o.memories;
      try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}
      try{render()}catch(e){}
    };
    function lockUI(){
      var v=document.getElementById('view');if(!v)return;
      var row=v.querySelector(':scope>.mlkrow');
      if(!v.querySelector('.pastv,.pyv .vbg')){if(row)row.remove();return}
      var lk=!!ld().memories,st=lk?'1':'0';
      if(row&&row.getAttribute('data-on')===st)return;
      if(row)row.remove();
      row=document.createElement('div');row.className='plkrow mlkrow';row.setAttribute('data-on',st);
      row.innerHTML='<button class="plk'+(lk?' on':'')+'" aria-label="'+(lk?'D\u00e9verrouiller la page':'Verrouiller la page')+'" onclick="memLock()">'+(lk?CLOSED:OPEN)+'</button>'+(lk?'<i class="mlkm"></i>':'');
      v.insertBefore(row,v.firstChild);
    }
    var L='#view:has(.mlkm)';
    var st=document.createElement('style');
    st.textContent='.mlkrow{padding:4px 6px 0}'
     +L+' *{pointer-events:none!important}'
     +L+' .mlkrow,'+L+' .mlkrow *,'+L+' .ypl,'+L+' .ypl *,'+L+' .seg,'+L+' .seg *,'+L+' .pastv .pol,'+L+' .pastv .pol img{pointer-events:auto!important}'
     +L+' .ptor,'+L+' .pol.add,'+L+' .pol .vx,'+L+' .pol .vbar,'+L+' .vbp .vx{display:none!important}';
    document.head.appendChild(st);
    function start(){
      var v=document.getElementById('view');
      if(!v){setTimeout(start,300);return}
      new MutationObserver(lockUI).observe(v,{childList:true});
      lockUI();
    }
    start();
  }catch(e){console.warn('cadenas Memories ignoré :',e)}
})();
