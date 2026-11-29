# À coller dans AGENDA-MAP.md (v74)

## Tableau "JavaScript : loaded in this exact order" : ajouter deux lignes
| 14 | `app-day4.js` | Chargé après `app-mylife.js`. Contenu non décrit ici (à vérifier au prochain envoi). |
| 15 | `app-week2.js` | **Chargé en dernier.** Page Semaine : `rows` (une seule ligne vide visible, Entrée en ajoute une, 5 max), `wkOverview` (bande de la semaine sans points, fourchette des repas gardée), carte Objectifs en charbon (classe `wk2` ajoutée par `weekPage`), bandeaux Dim/Lun… en verre bombé, texte pâle pour une tâche cochée. Son propre `<style>` injecté. Ne change aucune police. |

## Tableau "Screen -> files to ask for" : remplacer les lignes Week page et Week planner
| Week page / planner (bande, Objectifs, jours) | **`app-week2.js`** | `app-week-home.js` (`wkOverview` d'origine, styles de base), `app-extras.js` (anciens styles post-it et bandeaux, surchargés), `app-core1.js` (`postit`), `app-core2.js` (`weekPlan`, `rows`, `wl`) |

## Notes
- `wkOverview` est d'abord définie dans `app-week-home.js`, puis redéfinie dans `app-week2.js` (la dernière gagne).
- `app-extras.js` n'a pas été modifié : ses anciens styles (post-it rose, bandeaux charcoal) sont écrasés par `app-week2.js` (sélecteurs plus précis + `!important`).

## Change log : ajouter
- Steps v69 à v73 non consignés ici (voir les fichiers).
- Step 27: v74. Nouveau fichier `app-week2.js` (ajouté à `SHELL` et à `index.html`) : page Semaine au style de l'accueil (carte Objectifs charbon, bandeaux vitrés, bande vitrée sans points, une ligne à la fois avec Entrée, texte pâle pour les tâches faites). `index.html` et `sw.js` changés. `sw.js` à v74.
