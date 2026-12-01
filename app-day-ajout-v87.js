
/* v87 : statistiques du temps : etoile fuchsia a la place du cercle marine "Etoile" */
(function(){
  var STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z" fill="#d6168f" stroke="#d6168f" stroke-width="1" stroke-linejoin="round"/></svg>';
  WXC[6]='#d6168f';
  var _ws=wxStatsHTML;
  wxStatsHTML=function(y){
    var h=_ws(y);
    h=h.replace(/<span class="wxs([^"]*)"><img src="img-wx6\.webp"[^>]*><\/span>/g,'<span class="wxs$1 wxst">'+STAR+'</span>');
    h=h.replace(/<i style="background:#d6168f"><\/i>(?=\u00c9toil\u00e9<)/g,'<i class="wxlgs">'+STAR+'</i>');
    return h;
  };
  var st=document.createElement('style');
  st.textContent='.wxs.wxst{background:transparent;overflow:visible}.wxs.wxst svg{display:block;width:100%;height:100%}'
  +'.wxlg i.wxlgs{background:none;border-radius:0;width:13px;height:13px}.wxlg i.wxlgs svg{display:block;width:100%;height:100%}';
  document.head.appendChild(st);
})();
