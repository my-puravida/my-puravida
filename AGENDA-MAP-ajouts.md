# À coller dans AGENDA-MAP.md (v75) — en plus des ajouts v74

## Tableau JavaScript : ajouter
| 16 | `app-cal2.js` | **Chargé en dernier.** (1) Pastilles du calendrier en pastel vitré (modifie `PLC`, `PLO`, redéfinit `plHtml`) : plage cyan, kombucha jaune maïs, arrivée/départ charbon, **border run vert**, anniversaire fuchsia, autres roses. (2) Jours de pleine lune : le numéro est remplacé par une demi-lune noire (enveloppe `tdg` et `dg`). (3) Nouveau type **Border run** (`KO`, `dlbl`, `DTL`, légende, recherche). (4) Page du mois : Objectifs du mois (`.postit.mpi`) et Dates importantes (`.mcd`) en cartes charbon avec titre en verre bombé. Son propre `<style>`. Ne change aucune police. |

## Tableau Screen -> files : ajouter
| Calendrier annuel (couleurs des pastilles, légende, Border run) | **`app-cal2.js`** | `app-core2.js` (`PLC`, `PLO`, `plHtml`, `legend`, `KO`), `app-week-home.js` (style annuel) |
| Page du mois (Objectifs du mois, Dates importantes) | **`app-cal2.js`** | `app-core1.js` / `app-core2.js` (`monthPage`, `lst`, `datesSec`), `app-week-home.js` (post-it `.mpi`) |

## Change log : ajouter
- Step 28: v75. Nouveau fichier `app-cal2.js` (ajouté à `SHELL` et à `index.html`) : pastilles vitrées pastel, type Border run, demi-lune des pleines lunes, page du mois en cartes charbon. `index.html` et `sw.js` changés. `sw.js` à v75.
