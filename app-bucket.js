/* v81 : page Bucket list (verre blanc, reflets, calligraphie, compteur de rêves réalisés).
   Charge apres app-cal2.js : redefinit bucketPage() en entier (la version de app-core2.js et son renommage
   "← Dream board" de app-photos-tab.js ne servent plus). Les donnees (cle ag-bl) et les fonctions
   blOpen, blBack, blTog, blDel, blNew, blFil, blS ne changent pas. Fond marbre + fleurs : celui du Dream board (#view.dmv).
   Polices : Great Vibes et Allura (index.html). Tout est dans un try/catch. */
(function(){
  try{
    if(typeof bucketPage==='undefined'||typeof BL==='undefined')return;
    var G='linear-gradient(135deg,#fff 0%,#d9d8d6 42%,#fbfbfa 65%,#c2c1bf 100%) border-box';
    var css='.bk2{padding:2px 2px 26px;color:#39393b}'
     +'.bk2 .back{display:block;margin:0 0 4px}'
     +'.bk2k{display:flex;align-items:center;gap:10px;margin:14px 0 0;font:500 10px Montserrat,sans-serif;letter-spacing:.32em;color:#707072}'
     +'.bk2k::before,.bk2k::after{content:"";height:1px;background:#b5b3b4}.bk2k::before{width:26px}.bk2k::after{flex:1;max-width:60px}'
     +'.bk2 h1.bk2t{margin:0;padding:2px 0 8px;font:400 clamp(58px,17vw,76px)/1.05 "Great Vibes","Allura",cursive;letter-spacing:0;text-align:left;'
     +'background:linear-gradient(135deg,#2a292b,#707072 55%,#39393b);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;color:transparent;filter:drop-shadow(0 2px 1px rgba(255,255,255,.9))}'
     +'.bk2o{display:flex;align-items:center;justify-content:center;gap:10px;margin:-2px auto 14px;width:78%}'
     +'.bk2o i{flex:1;height:1px;background:linear-gradient(90deg,transparent,#929093)}.bk2o i+svg+i{background:linear-gradient(90deg,#929093,transparent)}'
     +'.bk2c{display:flex;align-items:center;gap:14px;margin:6px 0 16px}'
     +'.bk2r{--p:0;flex:0 0 138px;height:138px;padding:8px;border-radius:50%;background:conic-gradient(#39393b 0,#929093 calc(var(--p)*1%),#e3e2e0 calc(var(--p)*1%));box-shadow:0 12px 16px -10px rgba(82,81,86,.5),inset 0 0 0 1px rgba(255,255,255,.9)}'
     +'.bk2r>div{height:100%;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;background:radial-gradient(ellipse 60% 30% at 50% 10%,#fff,rgba(255,255,255,0)),linear-gradient(180deg,#fff,#f6f5f3 60%,#e9e8e6);box-shadow:inset 0 3px 2px #fff,inset 0 -10px 12px -8px rgba(150,148,146,.35),0 0 0 2px #fff}'
     +'.bk2r b{font:500 34px/1 Lora,Georgia,serif}.bk2r small{margin-top:5px;font:500 8.5px/1.35 Montserrat,sans-serif;letter-spacing:.14em;text-align:center;color:#707072}'
     +'.bk2q{flex:1;padding-left:14px;border-left:1px solid #b5b3b4;font:400 29px/1.05 Allura,"Great Vibes",cursive;color:#39393b}'
     +'.bk2 .g{border:2px solid transparent;background:radial-gradient(ellipse 60% 28% at 50% 6%,#fff,rgba(255,255,255,0)) padding-box,linear-gradient(180deg,#fff,#f7f6f4 60%,#ecebe9) padding-box,'+G+';box-shadow:inset 0 2px 0 #fff,inset 0 -8px 10px -8px rgba(150,148,146,.3),0 9px 12px -8px rgba(82,81,86,.32)}'
     +'.bk2 .gd{border:2px solid transparent;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5);background:radial-gradient(ellipse 60% 28% at 50% 6%,rgba(255,255,255,.55),rgba(255,255,255,0)) padding-box,linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0) 52%) padding-box,linear-gradient(180deg,#6b6a6d,#3b3a3d 55%,#222124) padding-box,'+G+';box-shadow:inset 0 2px 0 rgba(255,255,255,.5),inset 0 -8px 10px -6px rgba(0,0,0,.7),0 10px 14px -8px rgba(0,0,0,.6)}'
     +'.bk2p{display:flex;gap:8px;margin-bottom:14px}.bk2p button{flex:1;border-radius:999px;padding:11px 4px;font:600 10.5px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#39393b;cursor:pointer}.bk2p button.gd{color:#fff}'
     +'.bk2l{display:flex;align-items:center;gap:12px;margin:0 0 9px;padding:11px 12px 11px 14px;border-radius:18px}'
     +'.bk2l .ck{flex:0 0 28px;width:28px;height:28px;padding:0;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer}'
     +'.bk2l .tx{flex:1;min-width:0;font:400 15px/1.25 Lora,Georgia,serif}.bk2l .tx small{display:block;margin-top:2px;font:500 9px Montserrat,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#707072}'
     +'.bk2l.dn .tx{color:#b5b3b4}.bk2l .x{border:0;background:none;color:#b5b3b4;font-size:13px;padding:4px 6px;cursor:pointer}'
     +'.bk2e{padding:8px 4px;text-align:center;font:italic 17px/1.35 Lora,Georgia,serif;color:#707072}'
     +'.bk2a{display:flex;gap:8px;align-items:center;margin-top:14px}'
     +'.bk2a .in{flex:1;min-width:0;display:flex;align-items:center;gap:8px;border-radius:16px;padding:0 12px}'
     +'.bk2a input{flex:1;min-width:0;border:0!important;background:none!important;outline:none;padding:13px 0;font:italic 15px Lora,Georgia,serif;color:#39393b;border-radius:0}'
     +'.bk2a select{flex:0 0 auto;width:auto;border-radius:16px;padding:13px 8px;font:500 13px Lora,Georgia,serif;color:#39393b}'
     +'.bk2a .pl{flex:0 0 48px;width:48px;height:48px;border-radius:50%;font-size:28px;line-height:1;cursor:pointer;padding:0}';
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var HEART='<svg width="22" height="20" viewBox="0 0 24 22" fill="none" stroke="#895a64" stroke-width="1.5" stroke-linecap="round"><path d="M12 20C4 14 2 9 5 5.500 7.500 3 11 4 12 7 13 4 16.500 3 19 5.500 22 9 20 14 12 20Z"/></svg>';
    bucketPage=function(){
      var tot=BL.length,dn=BL.filter(function(x){return x.d}).length,p=tot?Math.round(dn*100/tot):0;
      var h='<div class="bk2"><button class="back" onclick="blBack()">← Dream board</button>';
      h+='<div class="bk2k">MES RÊVES À COCHER</div><h1 class="bk2t">Bucket list</h1><div class="bk2o"><i></i>'+HEART+'<i></i></div>';
      h+='<div class="bk2c"><div class="bk2r" style="--p:'+p+'"><div><b>'+dn+' / '+tot+'</b><small>RÊVES<br>RÉALISÉS</small></div></div><div class="bk2q">Les rêves sont faits pour devenir réalité…</div></div>';
      h+='<div class="bk2p">'+[['all','Tous'],['todo','À faire'],['done','Réalisés']].map(function(x){return '<button class="'+(blF===x[0]?'gd':'g')+'" onclick="blFil(\''+x[0]+'\')">'+x[1]+'</button>'}).join('')+'</div>';
      var shown=0;
      BL.forEach(function(x,i){
        if(blF==='todo'&&x.d)return;if(blF==='done'&&!x.d)return;
        shown++;
        h+='<div class="bk2l g'+(x.d?' dn':'')+'"><button class="ck '+(x.d?'gd':'g')+'" aria-label="Réalisé" onclick="blTog('+i+')">'+(x.d?'✓':'')+'</button><div class="tx">'+esc(x.t)+'<small>'+esc(x.y)+(x.d?' · réalisé le '+fmtD(x.d):'')+'</small></div><button class="x" aria-label="Supprimer" onclick="blDel('+i+')">✕</button></div>';
      });
      if(!shown)h+='<div class="bk2e">'+(tot?'Rien ici pour le moment.':'Commence ta liste de rêves : écris-en un ou touche « Idées ».')+'</div>';
      h+='<div class="bk2a"><label class="in g"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#707072" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/></svg><input id="bln" placeholder="Un nouveau rêve…" onkeydown="if(event.key===\'Enter\')blNew()"></label>';
      h+='<select id="bly" class="g"><option>Un jour</option><option>2026</option><option>2027</option><option>2028</option></select><button class="pl gd" aria-label="Ajouter" onclick="blNew()">+</button></div>';
      return h+'</div>';
    };
    try{render()}catch(e){}
  }catch(e){console.warn('app-bucket.js ignoré :',e)}
})();
