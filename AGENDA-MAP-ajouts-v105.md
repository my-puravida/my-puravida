# À coller dans AGENDA-MAP.md (v105)

**Tableau JavaScript, nouvelles lignes (juste après `app-dream.js`) :**

| 19 | `app-crystals.js` | **Cristaux (v103)** : médaillon sur le Dream board (`img-crystal-medal.webp`, `cryOpen()`) -> fiche d'un cristal (photo, nom, mots, description, bienfaits, purification, intentions, belles associations ; remplissage automatique par le nom). Données : clé `ag-crystals` (`{c:[{id,n,t,d,b,p,x,a,i}]}`), photo = référence `idb:<id>` (IndexedDB `agenda-photos`), incluse dans la sauvegarde. Cadenas du Dream board (`ag-plk`, `dream`) : lecture seule quand fermé. Enveloppe `visionPage`, `render`, `swipeNav`. |
| 19b | `app-crystals2.js` | **Page « Cristals » (v105)**, chargée juste après `app-crystals.js` : liste de cartes en ordre alphabétique (verre blanc bombé), bouton « Associations des cristals », « Mes intentions » (lit le champ `x` de chaque cristal). **Associations** : ajout, modification, suppression ; clé `ag-cr-assoc` (`[{id,n,s,d,i,p}]`, 6 associations de départ). Lit `ag-crystals` mais ne l'écrit jamais. La fiche d'un cristal reste celle de `app-crystals.js` (`cryDet`). Cadenas : lecture seule. Enveloppe `visionPage`, `render`, `swipeNav` et redéfinit `cryOpen`, `cryList`, `cryDet`. |

(Les ordres suivants, `app-act60.js`, `app-home2.js` et `app-memlock.js`, ne changent pas.)

**Tableau « Screen -> files » :** ligne *Crystals icon* -> *Cristaux (page Cristals, associations, fiches)* : `app-crystals2.js` (liste, associations, intentions), `app-crystals.js` (fiche d'un cristal, photos, données).

**Change log :**

- Step 45: v105. Nouvelle page Cristals (`app-crystals2.js`), `index.html` (balise script après `app-crystals.js`) et `sw.js` (v105, fichier ajouté à `SHELL`).
