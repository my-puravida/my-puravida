# À coller dans AGENDA-MAP.md (v93)

**Tableau JavaScript, nouvelle ligne (ordre 19, après `app-dream.js`) :**

| 19 | `app-crystals.js` | **Cristaux (v93)** : médaillon cliquable en haut à droite du Dream board (wrap `visionPage`, image `img-crystal-medal.webp`) -> page « Mes cristaux » (liste de cartes + fiche : photo, nom, mots, Description, Bienfaits, Purification, Intentions, Belles associations, tout modifiable). Données : clé `ag-crystals` (`{c:[{id,n,t,d,b,p,x,a,i}]}`), photo `idb:<id>` (IndexedDB), incluse dans « Tout exporter » (aperçu de la photo, pas l'original). Cadenas Dream board fermé : lecture seule (lit la clé `ag-plk`). Wrap aussi `render` et `swipeNav`. Son CSS est injecté par le fichier. |

**Tableau « Screen -> files » :**

| **Cristaux** (médaillon, page Mes cristaux) | **`app-crystals.js`** | `app-dream.js` (page Dream board), `app-day4.js` (cadenas) |

**Tableau Images :**

| `img-crystal-medal.webp` | Médaillon de cristal du Dream board (fond transparent, 232 x 264 px) |

**Change log :**

- Step 33: v93. Nouvelle page « Mes cristaux » ouverte par un médaillon de cristal sur le Dream board. Nouveau `app-crystals.js` et `img-crystal-medal.webp`; `index.html` (balise script) et `sw.js` (v93, 2 fichiers ajoutés dans `SHELL`). Aucun autre fichier modifié.

- Step 34: v94. Section « Belles associations » ajoutée aux fiches de cristaux (`app-crystals.js`, champ `a`). `sw.js` à v94. `index.html`, `sw.js` (v94) et l'image inchangés pour le reste.

- Step 35: v95. Page cristaux : cadenas aussi sur la page « Mes cristaux » (même clé `ag-plk`, `cryLock()`), message quand la liste est vide, cadenas Dream board / My life en verre rose (CSS `.plk` redéfini dans `app-crystals.js`), médaillon plus grand avec étoiles SVG scintillantes. `app-crystals.js` et `sw.js` (v95).

- Step 36: v96. Dream board : cadenas en haut à gauche, médaillon cristal plus petit dans le coin droit. Fiche cristal : remplissage automatique (tableau `KB` de 20 cristaux dans `app-crystals.js`, `cryAuto()`) quand on écrit le nom, seulement dans les champs vides, tout reste modifiable. `app-crystals.js` et `sw.js` (v96).

- Step 37: v97. 7 cristaux ajoutés à la liste automatique (œil de faucon, rhodochrosite, chrysocolle, apatite bleue, septaria, agate mousse, agate noire). Ma collection de départ (11 cristaux, sans photos (à ajouter par toi)) se crée une seule fois (clé `ag-cr-seed`). `app-crystals.js`, `sw.js` (v97).

- Step 38: v98. Collection de départ sans photos (descriptions seulement) ; les images `img-cr-*.webp` ne sont pas utilisées et ne doivent pas être envoyées. `app-crystals.js` et `sw.js` (v98).

- Step 39: v99. Page cristaux : nom de la carte dans un encadré vitré avec reflets (comme les albums de My life), mots en pastilles verre fin gris argenté. Correction : les fiches existantes aux champs vides (ex. Améthyste) sont remplies une seule fois (clé `ag-cr-fill99`) et le remplissage se fait aussi en quittant la fiche. `app-crystals.js` et `sw.js` (v99).
