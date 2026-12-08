# À coller dans AGENDA-MAP.md (v109, regroupe v105 à v109)

**Tableau JavaScript : lignes (dans cet ordre, après `app-dream.js`) :**

| 18b | `app-crystals0.js` | **Complète la collection de cristaux (v107)**, une seule fois (drapeau `ag-cr-v107`). Chargé AVANT `app-crystals.js`. Ajoute les cristaux manquants (agates, quartz, chrysoprase, hypersthène, jaspe océan, sélénite…) sans doublon ni remplacement. |
| 19 | `app-crystals.js` | **Cristaux (v103)** : médaillon du Dream board, fiche d'un cristal (photo, nom, mots, description, bienfaits, purification, intentions, belles associations), clé `ag-crystals`, photos `idb:<id>`. |
| 19b | `app-crystals2.js` | **Page « Cristals » (v105 à v109)**, chargée après `app-crystals.js` : liste de cartes en ordre alphabétique, bouton « Associations des cristals », « Mes intentions ». **Associations** (clé `ag-cr-assoc`, drapeaux `ag-cr-assoc2`) : ajout, modification, suppression, **loupe de recherche** (`cryAQ`) avec raccourcis, 17 associations de départ. **Fiche d'un cristal** : chaque encadré de texte (`textarea.cyx`) a un **« + »** qui l'agrandit complètement (`c2Big`) et un bouton **« Fermer »** en dessous (`c2Sm`), ajoutés par `decor()` après chaque `render` ; texte illimité, enregistré à chaque frappe par `app-crystals.js`. Cadenas du Dream board : lecture seule. |

**Change log :**

- Step 45: v105. Nouvelle page Cristals (`app-crystals2.js`), `index.html`, `sw.js`.
- Step 46: v106. Page Associations : bouton « Ajouter une association » toujours visible (message si cadenas fermé).
- Step 47: v107. Nouveau `app-crystals0.js` (16 cristaux ajoutés à la collection), `index.html` (script avant `app-crystals.js`).
- Step 48: v108. Loupe de recherche dans Associations et 11 nouvelles associations (`app-crystals2.js`).
- Step 49: v109. Fiche d'un cristal : « + » pour agrandir chaque encadré et « Fermer » en bas (`app-crystals2.js`), `sw.js` (v109).
