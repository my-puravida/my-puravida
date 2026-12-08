/* v107 : ajoute a la collection de cristaux ceux qui manquent (une seule fois, drapeau 'ag-cr-v107').
   Charge AVANT app-crystals.js : ainsi la collection lue par app-crystals.js contient deja ces cristaux.
   Un cristal deja present (meme nom) n'est jamais remplace ni duplique ; un cristal supprime plus tard ne revient pas.
   Informations traditionnelles, non medicales. Tout est dans un try/catch. */
(function(){
  try{
    var K='ag-crystals',F='ag-cr-v107';
    if(localStorage.getItem(F))return;
    var o=null;try{o=JSON.parse(localStorage.getItem(K))}catch(e){}
    if(!o||!o.c)o={c:[]};
    function N(x){return String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]+/g,' ').trim()}
    function nid(){return Date.now().toString(36)+Math.random().toString(36).slice(2,8)}
    var AG='Rinçage rapide à l’eau claire, fumée de sauge ou lune. Évite le soleil prolongé : la couleur peut pâlir.';
    var L=[
      ['Chrysoprase','Cœur, Optimisme, Acceptation','Calcédoine vert pomme translucide, proche du jade. Pierre douce de la joie et du renouveau.','Traditionnellement associée à l’optimisme, à l’acceptation de soi et à l’ouverture du cœur.','Rinçage rapide à l’eau claire, fumée de sauge ou lune. Éviter le soleil prolongé et la chaleur : la couleur peut pâlir.','J’ouvre mon cœur à ce qui est bon.','Quartz rose, Jade, Aventurine verte'],
      ['Hypersthène','Confiance, Calme, Équilibre','Pierre gris sombre à reflets métalliques ou cuivrés, de la famille des pyroxènes.','Associée au calme face au stress, à la confiance en soi et à la stabilité émotionnelle.','Fumée de sauge, sons ou lune. Éviter l’eau prolongée.','Je garde mon calme et ma confiance.','Labradorite, Obsidienne, Œil de faucon'],
      ['Jaspe océan','Joie, Légèreté, Équilibre','Jaspe aux cercles vert, crème, rose et orangé, qui évoquent la mer.','Associé à la joie de vivre, à la légèreté et à l’équilibre émotionnel.','Rinçage rapide à l’eau claire, fumée de sauge ou lune.','Je choisis la joie, simplement.','Chrysoprase, Aventurine verte, Quartz rose'],
      ['Agate cornaline','Énergie, Motivation, Courage','Agate orange à rouge, souvent rayée, chaude et vive.','Associée à l’énergie, à la motivation et au courage d’agir.','Eau claire, fumée de sauge ou soleil doux.','J’avance avec énergie et confiance.','Citrine, Œil de tigre, Apatite bleue'],
      ['Agate bleue','Calme, Sérénité, Expression','Agate bleue unie ou nuagée, souvent teintée.','Associée au calme, à la sérénité et à une expression douce.',AG,'Je respire et je m’exprime avec douceur.','Célestine, Agate bleue rayée, Quartz bleu'],
      ['Agate bleue rayée','Calme, Apaisement, Communication','Agate à bandes bleues, lisse et douce, souvent teintée.','Associée au calme, à l’apaisement et à une communication posée.',AG,'Je parle et j’écoute avec calme.','Célestine, Améthyste, Quartz bleu'],
      ['Agate mousse bleue','Sérénité, Fraîcheur, Croissance','Agate translucide bleutée aux inclusions en forme de mousse.','Associée à la sérénité, à la fraîcheur d’esprit et à la croissance tranquille.',AG,'Je grandis dans le calme.','Agate mousse, Célestine, Quartz clair'],
      ['Quartz bleu','Calme, Clarté, Expression','Quartz bleu, du bleu nuit au bleu moyen, souvent tacheté.','Associé au calme mental, à la clarté et à l’expression de soi.',AG,'Je pense et je parle avec calme.','Apatite bleue, Œil de faucon, Lapis-lazuli'],
      ['Agate violette','Sérénité, Intuition, Douceur','Agate aux tons lilas à violet.','Associée à la sérénité, à l’intuition et à un sommeil paisible.',AG,'Je lâche prise en douceur.','Améthyste, Agate violette rayée, Célestine'],
      ['Agate violette rayée','Douceur, Calme, Rêve','Agate à bandes violettes concentriques.','Associée à la douceur, au calme et à la rêverie apaisée.',AG,'Mon esprit se pose, mes rêves s’éclairent.','Améthyste, Agate violette, Quartz rose'],
      ['Agate rose magenta','Tendresse, Joie, Confiance','Agate rose vif à magenta, souvent teintée.','Associée à la tendresse, à la joie et à la confiance en soi.',AG,'Je m’autorise la joie et la tendresse.','Quartz rose, Rhodochrosite, Flower agate'],
      ['Agate verte rayée','Équilibre, Calme, Croissance','Agate à bandes vertes.','Associée à l’équilibre, au calme et à la stabilité.','Rinçage rapide à l’eau claire, fumée de sauge ou lune.','Je suis en équilibre.','Agate mousse, Jade, Chrysoprase'],
      ['Agate noire rayée','Protection, Ancrage, Force','Agate noire à bandes grises ou blanches, souvent taillée en croissant de lune.','Associée à la protection, à l’ancrage et à la force tranquille.','Rinçage rapide à l’eau claire, fumée de sauge ou lune.','Je suis ancrée et protégée.','Obsidienne, Septaria, Tourmaline noire'],
      ['Quartz arc-en-ciel','Clarté, Joie, Inspiration','Quartz clair traversé de petits arcs-en-ciel (fractures qui diffractent la lumière).','Associé à la clarté, à la joie et à l’inspiration.','Rinçage rapide à l’eau claire, fumée de sauge ou lune. Éviter les chocs : il est fragile.','Je laisse entrer la lumière.','Cristal de roche, Quartz rose, Citrine'],
      ['Cristal de roche','Clarté, Amplification, Pureté','Quartz incolore et transparent, la « pierre maîtresse » de la lithothérapie.','Associé à la clarté d’esprit et à l’amplification des intentions.','Eau claire (rincer vite), fumée de sauge, soleil ou lune.','Mes intentions sont claires et limpides.','Toutes les pierres : il amplifie leurs effets'],
      ['Sélénite','Pureté, Paix, Purification','Plaque ou cristal de gypse blanc nacré, utilisé pour recharger les autres pierres.','Associée à la paix, à la clarté et à la purification des autres cristaux.','Jamais d’eau : elle se dissout. Chiffon sec, fumée de sauge ou lune.','Je me sens légère et en paix.','Toutes les pierres : on les pose dessus pour les recharger']
    ];
    L.forEach(function(x){
      if(o.c.some(function(c){return N(c.n)===N(x[0])}))return;
      o.c.push({id:nid(),n:x[0],t:x[1],d:x[2],b:x[3],p:x[4],x:x[5],a:x[6],i:''});
    });
    localStorage.setItem(K,JSON.stringify(o));
    localStorage.setItem(F,'1');
  }catch(e){console.warn('app-crystals0.js ignoré :',e)}
})();
