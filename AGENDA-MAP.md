# Mon agenda: file map (for Claude)

Installable PWA (GitHub Pages, repo `my-puravida`), French interface, all files at the repo root (no sub-folders).
Attach this file to every modification request. Claude tells me which files to send.

## Rules for every modification (Claude must follow)

1. **Always ask me for `sw.js`**, every time, even for a tiny change. Return it with the version number raised (`const VERSION = 'v91'` -> `'v92'`, etc.), otherwise the phone keeps showing the old version.
2. If a file is **added, renamed or deleted**, add or remove it in the `SHELL` list of `sw.js` (and in the `<script>` list of `index.html` for a JS file).
3. Use the "Screen -> files to ask for" table to decide which file(s) to request, and **only edit those**. Never guess the content of a file I have not sent.
4. Return only the changed files, plus the updated `sw.js` and this map (with a new line in the change log).
5. Show a preview first when possible, so I can ask for changes before uploading to GitHub.
6. Keep changes small and in the right file. Do not re-embed images as base64 inside the code.
7. **The last definition wins.** Before editing a function, check the later files in the load order (especially `app-vault.js`, `app-photos.js`, `app-photos-tab.js`, `app-day3.js`, `app-cover.js`, `app-mylife.js`, `app-day4.js`, `app-week2.js` and `app-cal2.js`) for a redefinition of the same function. A change that "has no effect" almost always means a later file overrides it.
8. **Start from the current files on GitHub**, never from an older copy. Add new lines without removing existing ones, and never lower `VERSION`.
9. **Keep one single map (this file).** Update it directly; do not create `AGENDA-MAP-ajouts` files.

## Files

| File | Role |
|---|---|
| `index.html` | Page skeleton only (about 2 KB). Links to the CSS and JS files below. Loads Google Fonts from the web. |
| `style.css` | Main design (loaded in the head). |
| `style-late.css` | Final overrides (loaded at the very end, after all JS, so it wins over the rest). Keep it last. Holds, among others: tabs glass style (v53), Dream board chips (v55), "Cette semaine" glass banner and dot colors e1 to e5 (v78/v79), tab order Accueil / 2026 / 2027 / Dream board / My life / Memories (v83, display only). |
| `sw.js` | Service worker (offline mode). Has the file list `SHELL` and the `VERSION` number. Since v36 the install is tolerant: a missing image or icon (`.webp` / `.png`) no longer blocks the update; a missing page, CSS, JS or manifest still does. |
| `manifest.webmanifest` | App name, colors, icons. |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` | App icons. |
| `img-*.webp` / `img-mk.png` | Images (see below). |

## JavaScript: loaded in this order (as in `index.html`; later files can override functions of earlier ones)

The order below is the order of the `<script>` tags in `index.html`.

| Order | File | Contents |
|---|---|---|
| 1 | `app-core1.js` | Base app: months, weeks, years, shopping list, meals, timer, special dates, themes, notes and calculator, beach and tides, Bitcoin, start of Vision board. Holds the original `TABS` list (the Vision board tab is renamed "Dream board" later, in `app-photos-tab.js`) |
| 2 | `app-core2.js` | Vision board (`visionPage`, `bucketPage`), chores, home page, backup/restore (OLD versions, replaced by `app-photos.js`), exchange rates, bucket list, week planner, day page, past years, search, activity icons, swipe navigation |
| 3 | `app-day.js` | Top-right menu, universal search, day page versions (photos, summary), weather of the day (`WXI`, `WXL`, `wxTile`, `WXC`), **time statistics base (`wxStatsHTML`)** |
| 4 | `app-icons.js` | Date icons (`DTI`), activity icons (`ACTIMG`), voice dictation, beach choice, post-its, magazine-style day page (`.mhero`, replaced later by `app-day3.js`), week overview |
| 5 | `app-week-home.js` | **Monkeys (Singes): `mkOn`, `mkTog`, the monkey icon on the day page card and the monkey statistics**, walking activity, annual calendar, home page styles (magazine frame, calendar sheet, post-it), month goals, Memories, crystals icon |
| 6 | `app-day2.js` | Day page icons, photo viewer, 30 min timer, mood, power and water outages, notes sharing, year chips (2026 / 2027) of the Vision board |
| 7 | `app-extras.js` | Photo viewer with zoom, Vision board per year, tides 2027, live Bitcoin, backup reminder, moods and review, week strip, fireworks, voice and lock in notes |
| 8 | `app-vault.js` | Secret vault (6-digit code, AES encryption), Aqua activity, outages in statistics, v35 block (moods, icons, + bar), v38/v39 block (mood images). Ends with the first `render()` call |
| 9 | `app-photos.js` | Photo storage in IndexedDB (original + preview), migration of old base64 photos, adding/deleting photos (`dph`, `vbAdd`, `dpd`, `vbDel`), photo counter, **Backup screen** (`bkHTML`, 2 buttons: Tout exporter / Tout restaurer), export in zip parts (`agExportAll`), restore (`agRestoreAll`), share dialog (Proton Drive etc.). In the data, a photo is just a reference `idb:<id>` |
| 10 | `app-photos-tab.js` | **Photos tab** (albums, photo of the month, banner `img-photos-banner.webp`, key `ag-albums`, "Organiser" mode with drag handle and arrows for albums and photos). Adds `Photos` to `TABS`. Also holds the **v52 "Dream board" block** at its end: renames the tab (`TABS[1]`), replaces the Vision board title/medallion/phrase by the banner `img-dream-banner.webp` (a tap on it opens the bucket list), gives the page the same marble background as Photos (`#view.dmv`). Ends with `render()` |
| 11 | `app-day3.js` | **Day page (current version, v63)**: wraps `dayPage()` and rebuilds the top: glass banner "Another day in paradise…", Polaroid (photo or placeholder, day and date, previous/next arrows), weather card (4 icons + Plage, Singes, Humeur), then **three cards Entraînement / Espagnol / Méditation (v113)**: all icons of the category shown (faded if not ticked in the week planner, lit with a rose outline if ticked) plus a notes zone each, saved in the day data as `dday.ne`, `dday.ns`, `dday.nm` (`obnSet()`). Entraînement = all activity icons except `mx` (Méditation) and `sx` (Espagnol). Keeps the rest (Gratitude, Sons au réveil, Ma journée) from earlier layers. Ends with `render()` |
| 12 | `app-cover.js` | Cover page (`img-cover.webp`, quote of the day) and 4-digit code (`img-code.webp`), shown at every opening. Hash kept in key `cvr-hash` (outside the backup) |
| 13 | `app-mylife.js` | (1) shows the tab `Photos` as **"My life"** (display only: the internal name stays `Photos`); (2) **Dream board and Memories: "Organiser" button + ‹ › arrows to move photos** (wraps `visionPage`, moves `VB.p`, saves with `vbS()`); (3) **day page: default image `img-day-default.webp` inside the Polaroid when the day has no photo**. Own `<style>` injected from the file. Everything is inside a `try/catch` |
| 14 | `app-day4.js` | **v72**: day page Polaroid: default image `img-day-default.webp`, date in large italic and weekday in small caps (wraps `dayPage`, finds the `dpm dpm0` block of `app-day3.js`). **v79**: home page "Cette semaine" strip: the dot under each day takes a shade of dusty pink according to the number of exercises ticked (classes `e1` to `e5`, colors in `style-late.css`; no dot when none; Méditation and Espagnol not counted). Wraps `homePage`. **v89 to v91**: **day page lock (cadenas)**, last block of the file: wraps `dayPage` again, puts a lock button (`.dlk`, `dayLock()`) on the same line as the "Retour" button (finds the first button/link whose text contains "retour", wraps it with the lock in a flex row `.dlkrow`; if not found, the lock goes in the corner of the banner `.dbn`). State per day in localStorage key `ag-dlock` (`{"y-m-d":1}`, month 0-based like `dy`). When locked, the page contains `<i class="dlkm">` and CSS `#view:has(.dlkm) *{pointer-events:none}` blocks everything except the Retour row and lock, the day arrows (`.dpn`) and the photo carousel (`.dcs`); camera and delete-photo buttons are hidden. Swipe between days still works. **v92**: same charcoal lock on **Dream board** and **My life** (last block of the file, `pageLock()`, key `ag-plk` = `{"mylife":1,"dream":1}`, one lock per tab): a row `.plkrow` is inserted at the top of `.ptp` (My life) or `.dbd` (Dream board) by a MutationObserver on `#view`; pages recognised by the `#view` class (`ptv` = My life, `dmv` + `.dbd` = Dream board). When locked: `#view:has(.plkm)` blocks everything except lock, albums opening, back to albums, viewing photos and the Bucket list button; add/delete/organise/captions/intentions/words hidden or blocked; `html.plkon` hides the Supprimer button of the photo viewer |
| 15 | `app-week2.js` | **Week page (v74)**: Objectifs card in charcoal (class `wk2`), day banners in glass, one empty line at a time (Enter adds a line, 5 max), week overview strip without dots (`wkOverview`), done tasks paler without strike-through. Own `<style>` |
| 16 | `app-cal2.js` | **Calendar and month page (v75 to v77, v88)**: glass pastel pills for important dates (`PLC`, `plHtml`), black half-moon on full-moon days, "Border run" date type, legend (`legend`), search filter, month page: Objectifs du mois and Dates importantes as charcoal cards. **v76**: Repas de la semaine and statistics (bigger activity icons, cyan beach bars). **v77**: **time statistics drawn as colored circles** (`WXD`, wraps `wxStatsHTML`/`wxTile`, overrides `WXC`); **v114**: pastel palette for circles, year bars and legend (sunny `#e2b22a`, few clouds `#f3dd8b`, cloudy `#cfcfd6`, sun and rain `#9ad4c0`, rain `#7fb2e5`, storm `#4b4a4f`); "Étoilé" is an indigo disc `#1f2a5c` with a light star `#f5e6a8` |
| 17 | `app-bucket.js` | Probably bucket list (not reviewed yet). Ask for it before touching the bucket list |
| 18 | `app-dream.js` | Dream board page (`.dbd`, 2027 only) |
| 19 | `app-crystals0.js` | **Completes the crystal collection**, once only (flag `ag-cr-v107`). Must load BEFORE `app-crystals.js`. Adds missing crystals without duplicating or replacing |
| 20 | `app-crystals.js` | **Crystals**: medallion on the Dream board (`img-crystal-medal.webp`, `cryOpen()`), crystal sheet (photo, name, words, description, benefits, purification, intentions, associations; auto-fill by name, list `KB`). Data: key `ag-crystals` (`{c:[{id,n,t,d,b,p,x,a,i}]}`), photo `idb:<id>`, included in backup. Read-only when the Dream board lock is closed. Wraps `visionPage`, `render`, `swipeNav` |
| 21 | `app-crystals2.js` | **Cristals page**, loaded after `app-crystals.js`: alphabetical cards, "Associations des cristals" (key `ag-cr-assoc`, add / edit / delete, search, folded with +), "Les 12 grandes familles de bienfaits" (`FAM`, `pgFam()`), "Mes intentions". Crystal sheet: + to enlarge each text box, "Fermer" below. Redefines `cryOpen`, `cryList`, `cryDet` |
| 22 | `app-act60.js` | **60 min activity** (code `hr`, `img-act-60.webp`), after Spanish. Ticked `hr` gives the darkest dot (`e5`) in "Cette semaine" |
| 23 | `app-home2.js` | Home page: full-moon badge removed, larger tide text |
| 24 | `app-memlock.js` | Lock on the Memories page (key `ag-plk`, `memLock()`) |
| 25 | `app-cover2.js` | Code page: filled dots in charcoal |
| 26 | `app-act2.js` | **Pranayama** activity (code `pr`, `img-act-pr.webp`) and home activity icons on 3 rows (change the order in `ROWS`) |

Notes:
- The app was built in layers: many functions are defined several times and the **last definition wins**. When changing a behavior, check later files too.
- `app-vault.js` ends with `render()`. `app-photos.js` loads after it and redefines the functions listed above. Anything about backup, restore or adding/deleting photos must be changed in `app-photos.js`, NOT in `app-core2.js` / `app-extras.js` (those edits would never show).
- `style-late.css` loads after all the JS.
- The day page top (`.mhero` of `app-icons.js`) is no longer used: `app-day3.js` replaced it (v47 `.mhero.nop` CSS no longer exists).
- **Time statistics** (Statistiques -> Le temps) are built in `app-day.js` (`wxStatsHTML`) but **drawn by `app-cal2.js` (v77)**. The weather icons `img-wx0` to `img-wx6.webp` are still used on the home page, the day page and the weather sheet; only the statistics use the colored circles and the indigo star disc.
- **Day page lock**: the "Retour" button is found by its text, not by a class. If the Retour button is renamed, check `app-day4.js` (v89/v90 block).

## Screen -> files to ask for

Use this table to decide which files to request. "Start with" = ask for these first. "Layers" = later files that redefine or wrap the same screen (the last definition in load order wins), so ask for them too if the visible result comes from there.
For a **purely visual change** (colors, sizes, spacing, fonts) ask for `style.css` first, and `style-late.css` (it overrides `style.css`); the JS is usually not needed. Many recent looks (glass, charcoal cards, pills) are injected by the JS files themselves (`app-week2.js`, `app-cal2.js`).

| Screen / feature | Start with | Layers (check if needed) |
|---|---|---|
| Home page | `app-core2.js` | `app-week-home.js` (magazine frame, calendar sheet, post-it), `app-extras.js` (week strip), `app-day.js`, `app-vault.js` (v35 block: weather, Plage and Singes in the card), `app-day4.js` (dots of "Cette semaine"), `style-late.css` (glass banner v78), `app-home2.js` (tide, full moon), `app-act2.js` (activity rows) |
| **Day page** (banner, Polaroid, weather card, Objectifs) | **`app-day3.js`**, `app-mylife.js`, `app-day4.js` (default image, date style, **lock**) | `app-day2.js`, `app-icons.js`, `app-day.js`, `app-week-home.js`, `app-core2.js` (base), `app-vault.js`, `app-photos.js` (photos). Many layers: the day page is rebuilt several times |
| **Day page lock (cadenas)**, and lock of **Dream board / My life** | **`app-day4.js`** (last two blocks, v89 to v92) | `app-day3.js` (banner, Polaroid, arrows), `style-late.css` |
| Week page | `app-week2.js` (v74 look), `app-core1.js`, `app-core2.js` | `app-extras.js` (goals post-it, fireworks) |
| Week planner | `app-core2.js` | `app-icons.js` (pink banner, hearts), `app-week2.js` |
| Month page (Objectifs du mois, Dates importantes) | `app-cal2.js`, `app-core1.js` | `app-week-home.js` (month goals post-it) |
| Calendar pills, legend, full-moon half-moon, Border run | **`app-cal2.js`** | `app-core1.js` (`impTypes`, `tdg`, `dg`, `KO`), `app-icons.js` (`DTI`) |
| Annual calendar / years | `app-core1.js`, `app-core2.js` | `app-week-home.js` (artistic version), `app-cal2.js` (pills) |
| **Dream board** (banner, 2026 / 2027 chips, polaroids, intentions, words) | **`app-photos-tab.js`** (v52 block at the end), **`app-mylife.js`** (Organiser, arrows), `app-dream.js` (not sent yet) | `app-core2.js` (`visionPage`, `bucketPage`), `app-day2.js` (year chips), `app-photos.js` (adding/deleting photos), `style-late.css` |
| **Photos tab = "My life"** (albums, photo of the month) | **`app-photos-tab.js`**, `app-mylife.js` (tab label) | `style-late.css`, `img-photos-banner.webp` |
| Memories / Souvenirs (past years) | `app-core2.js` | `app-week-home.js`, `app-day2.js` (button renamed Memories), `app-extras.js`, `app-photos.js` (adding/deleting photos), `app-mylife.js` (Organiser), `app-memlock.js` (lock) |
| **Cover page / 4-digit code** | **`app-cover.js`** | `img-cover.webp`, `img-code.webp`, `app-cover2.js` (dot color) |
| Bucket list | `app-core2.js`, `app-bucket.js` (not sent yet) | `app-photos-tab.js` (back button "← Dream board") |
| Statistics (general, activities, outages) | `app-core1.js` | `app-day.js` (time statistics), `app-vault.js` (outages), `app-cal2.js` (v76: bigger activity icons, cyan beach bars) |
| **Statistics -> Le temps** (calendar of the month, table, year bars, legend, indigo star disc) | **`app-cal2.js`** (v77/v88 block, last in the file) | `app-day.js` (`wxStatsHTML`, `WXC`, `wxTile`), `style-late.css` |
| Shopping list | `app-core1.js`, `app-core2.js` | - |
| Meals / Repas de la semaine | `app-core1.js` | `app-day2.js`, `app-cal2.js` (v76 headings) |
| Timer | `app-core1.js` | `app-day2.js` (30 min stopwatch icon) |
| Important dates | `app-core1.js`, `app-core2.js` | `app-icons.js` (date icons `DTI`), `app-cal2.js` (pills, Border run) |
| Notes (important / quick, lock, micro) | `app-core1.js` | `app-icons.js` (two note styles), `app-extras.js` (micro, lock), `app-day2.js` (sharing) |
| Calculator | `app-core1.js` | - |
| Beach / tides | `app-core1.js` | `app-extras.js` (tides 2027), `app-icons.js` (beach choice) |
| Bitcoin | `app-core1.js`, `app-extras.js` | - |
| Exchange rates | `app-core2.js` | - |
| **Backup / restore / export** (Sauvegarde screen, zip, share to Proton Drive) | **`app-photos.js`** | `app-extras.js` (backup reminder), `app-core2.js` (old version, no longer shown) |
| **Photos: adding, deleting, storage, counter** (day page and Dream board) | **`app-photos.js`** | `app-day2.js` / `app-extras.js` (photo viewer) |
| Search | `app-core2.js` | `app-day.js` (universal search), `app-cal2.js` (Border run filter) |
| + button and its vertical icon bar | `app-vault.js` (v35 block) | `app-day.js` (old menu, no longer shown), `style-late.css` |
| Weather of the day (icons, sheet) | `app-day.js` | `app-icons.js`, `app-vault.js` (home card), `app-day3.js` (day page card). Icon pictures only: replace `img-wx0` to `img-wx6.webp`, no code needed |
| Activity icons / exercises | `app-core2.js`, `app-icons.js` | `app-week-home.js` (walking), `app-day2.js` (30 min), `app-vault.js` (Aqua, Etirement), `app-extras.js` (fireworks), `app-act60.js` (60 min), `app-act2.js` (Pranayama, rows) |
| Chores | `app-core2.js` | - |
| Themes / colors | `app-core1.js` | `style.css` |
| Moods / review | `app-vault.js` (v35 and v38/v39 blocks: `MOOD5`, mood images) | `app-extras.js`, `app-day2.js`, `app-icons.js` |
| Electricity / water outages | `app-day2.js` | `app-vault.js` (in statistics) |
| Photo viewer (zoom) | `app-day2.js` | `app-extras.js`, `app-photos.js` (loads the original image) |
| Voice dictation | `app-icons.js` | `app-extras.js` (micro in notes) |
| **Crystals** (Cristals page, associations, sheets) | **`app-crystals2.js`**, `app-crystals.js` (sheet, photos, data) | `app-crystals0.js` (initial collection), `app-dream.js`, `app-day4.js` (lock), `app-week-home.js` (old icon) |
| Monkeys (Singes) on the home page card | `app-vault.js` (v35 block, `wxHero`, uses `img-singe.webp`) | `app-week-home.js` (`mkOn`, `mkTog`, old home version) |
| Monkeys (Singes) on the day page and in statistics | `app-day3.js` (card), `app-week-home.js` (block "Singes : page du jour + statistiques") | `app-day2.js`, `app-vault.js` |
| Secret vault (opens only by a long press, 0.8 s, on the big day number of the home page) | `app-vault.js` | - |

## Images (all at the root)

| Files | Used for |
|---|---|
| `img-header.webp` | Top banner |
| `img-hero.webp` | Home page hero background (also the marble background `--hb` of the year pages, Photos and Dream board) |
| `img-bl.webp` | Bucket list button (old medallion, no longer shown on the Dream board page) |
| `img-photos-banner.webp` | Banner of the Photos ("My life") tab ("Life is a collection of moments") |
| `img-dream-banner.webp` | Banner of the Dream board tab ("Dream board", transparent background, 1200 px wide, white inside like the Photos banner) |
| `img-day-default.webp` | Default picture of the day page Polaroid when the day has no photo (yoga woman logo, white background like the Polaroid, about 600 px) |
| `img-cover.webp`, `img-code.webp` | Cover page and code page |
| `img-wx0` to `img-wx6.webp` | Weather icons, rose gold and pearl medallions (round, transparent corners, 320 px, since v112). 0 sun, 1 sun and cloud, 2 cloud alone (made from the rain cloud without drops), 3 rain with grey-blue cloud (was "sun and rain" before v112, no matching drawing), 4 rain with white cloud, 5 storm, 6 moon. Not used in the time statistics (colored circles and indigo star disc, see `app-cal2.js`) |
| `img-act-fx / yx / px / tp / aq / wx / mx / et / sx.webp` | Activity icons (workout, yoga, plank, trampoline, aqua, walk, meditation, stretching, Spanish). `img-act-tm.webp` is the 30 min icon |
| `img-mood-<code>.webp` (13 files) | Mood faces: ra Rayonnante, he Heureuse, ca Calme, fa Fatiguée, an Anxieuse, sp Spirituelle, mo Motivée, pe Pensive, no Nostalgique, ex Excitée, tr Triste, im Impatiente, re Reconnaissante |
| `img-plage.webp`, `img-singe.webp` | Beach and monkeys icons (home card and day page card) |
| `img-tb-*.webp` | Icons of the vertical bar opened by the + button (notes, panier, calc, devises, bitcoin, marees, lune, sablier, stats, loupe) |
| `img-plank.webp`, `img-tramp.webp` | Plank and trampoline icons |
| `img-dt-cat / family / other / arr / dep.webp` | Important-date icons |
| `img-crystal.webp` | Crystals icon |
| `img-crystal-medal.webp` | Crystal medallion on the Dream board (232 x 264 px) |
| `img-act-60.webp`, `img-act-pr.webp` | 60 min and Pranayama icons (round, transparent, 420 px) |
| `img-el.webp`, `img-wa.webp` | Electricity and water icons |
| `img-mk.png` | Old monkey cut-out, still referenced by old CSS of the home page |

To change an image: same format, same file name, upload to replace it, then raise the `VERSION` in `sw.js`.

## Change log

- Step 1: all images moved out of `index.html` into `img-*` files.
- Step 2: CSS and JS split into `style.css`, `style-late.css` and `app-*.js`; `sw.js` at v25.
- Step 3: added the screen -> files table.
- Step 4: secret vault now opens only by a long press on the big day number of the home page. Removed the other accesses. `app-vault.js` edited, `sw.js` at v34.
- Step 5: v35. Moods Pensive and Nostalgique; 9 new activity icons; new weather icons; Plage and Singes icons in the home card; home page in blanc gris with a charcoal gradient (`style-late.css`); the tools open from a vertical icon bar behind the + button. New code in a block at the end of `app-vault.js`.
- Step 6: v36. `sw.js` made tolerant: a missing image or icon no longer blocks the install of an update. Only `sw.js` changed.
- Step 7: v37. Fix "Espace insuffisant pour restaurer" in `app-photos.js`: each photo is stored in IndexedDB first and only the `idb:` reference goes to localStorage.
- Step 8: v39. Moods use the images `img-mood-<code>.webp`; block at the end of `app-vault.js`.
- Step 9: map corrected (`app-photos.js` added, rule 7, mood images).
- Step 10: v40. Day page monkey icon uses `img-singe.webp` (`app-week-home.js`).
- Step 11: v41. Home page order restored; today's circle in "Cette semaine" dark charcoal (`style-late.css`).
- Step 12: v42. Home page phrases (`.fc-qt`) 16 px (`style-late.css`).
- Step 13: v43. `img-wx0.webp` replaced by the silver sun. Image only.
- Step 14: v44. Day page: heart removed (`app-week-home.js`).
- Step 15: v45. Day page: crystals icon removed (`app-week-home.js`).
- Step 16: v46. `img-wx0.webp` ring color matched. Image only.
- Step 17: v47. Day page top box without photo: marble background (`style-late.css`, `.mhero.nop`; no effect since `app-day3.js`, rule removed later).
- Step 18: v48. Annual calendar: medallion hidden, marble background, charcoal texts (`style-late.css`).
- Step 19: v49. Tabs bar glass effect (`style-late.css`).
- Steps v50 and v51 were not logged: the **Photos tab** (`app-photos-tab.js`) and the **cover + 4-digit code** (`app-cover.js`).
- Step 20: v52. "Vision board" tab renamed **"Dream board"**, banner `img-dream-banner.webp`, marble background (`app-photos-tab.js`).
- Step 21: v53. Dream board banner white; tabs whiter and more 3D (`style-late.css`).
- Step 22: v54. Tab "Dream board" text smaller (`style-late.css`, selector `#tabs button:nth-child(2)`).
- Step 23: v55. Tap on the Dream board banner opens the bucket list; 2026 / 2027 chips in the same glass style.
- Step 24: v56. No code change: `img-dream-banner.webp` sent again, `sw.js` raised to force the download.
- Steps v57 to v66 were not logged here. What the files show: v57 "Organiser" mode in the Photos tab (`app-photos-tab.js`); v60 glass frame on album titles; v62 multi-line captions on Dream board photos; v63 new day page top in `app-day3.js`; v63/v64 album originals in the zip backup and zip parts of at most 45 MB (`app-photos.js`).
- Step 25: v67. New file `app-mylife.js` (tab "My life", Organiser + arrows, default day image). New image `img-day-default.webp`.
- Step 26: v68. Default image shown inside the Polaroid of the day page (`app-mylife.js`, `sw.js`); `img-day-default.webp` re-cut with a white background.
- Steps v69 to v86 were not logged here. What the files show: v72 new `app-day4.js` (Polaroid default image, date in large italic); v74 new `app-week2.js` (week page in charcoal and glass); v75 new `app-cal2.js` (glass pastel pills, half-moon, Border run, month page cards); v76 Repas de la semaine and statistics look (`app-cal2.js`); v77 time statistics as colored circles (`app-cal2.js`); v78 "Cette semaine" glass banner (`style-late.css`); v79 pink dots by number of exercises (`app-day4.js`, `style-late.css`); v83 tab order (`style-late.css`). Also in `sw.js`: `app-bucket.js` and `app-dream.js` (not seen).
- Step 27: v87. First attempt at the fuchsia star in `app-day.js`: no effect, because `app-cal2.js` (v77) redraws the time statistics after it. That block was removed from `app-day.js`.
- Step 28: v88. Statistiques -> Le temps: the navy "Étoilé" circle is now a **fuchsia star `#d6168f`** (calendar of the month, table, legend; year bars in the same fuchsia). Only the v77 block at the end of `app-cal2.js` changed, plus `sw.js` at v88. `app-cal2.js` added to the JS table, with `app-day4.js`, `app-week2.js`, `app-bucket.js` and `app-dream.js`. (The GitHub copy of `app-cal2.js` was still at v77 and the star was redone in this step.)
- Step 29: v89. The "Étoilé" star changed from fuchsia to **burnt orange `#cc5500`** (`app-cal2.js`). New **day page lock (cadenas)**: last block of `app-day4.js` (button `dayLock()`, key `ag-dlock`), first placed in the corner of the banner. `sw.js` at v89.
- Step 30: v90. Day page lock moved to the **same line as "Retour"**, on the right (flex row `.dlkrow`). When locked, "Retour", the day arrows, the swipe between days and the photo carousel still work; everything else is blocked. `app-day4.js` and `sw.js` at v90.
- Step 31: v91. Day page lock: now fully at the right end of the "Retour" line (row `.dlkrow` forced to full width, lock `margin-left:auto`) and in **charcoal** (open: charcoal outline and icon on white; locked: charcoal gradient with white icon). `app-day4.js` and `sw.js` at v91.
- Step 32: v92. Same charcoal lock on the **Dream board** and **My life** pages (`app-day4.js`, last block, key `ag-plk`). Files seen this step: `app-photos-tab.js`, `app-mylife.js`, `app-dream.js` (Dream board page `.dbd`, 2027 only) and `style-late.css`, none changed. `sw.js` at v92.
- v93: "Mes cristaux" page (`app-crystals.js`, `img-crystal-medal.webp`).
- v94: "Belles associations" on crystal sheets.
- v100: 60 min activity (`app-act60.js`).
- v101: home page full-moon badge removed, larger tide (`app-home2.js`).
- v102 / v103: Célestine and Flower agate added to the crystals.
- v104: Memories lock (`app-memlock.js`).
- v105: Cristals page (`app-crystals2.js`).
- v106: associations of Agate rubanée corrected; "Ajouter une association" button always visible.
- v107: `app-crystals0.js` (16 crystals added); code page dots in charcoal (`app-cover2.js`).
- v108: search in Associations and 11 new ones; Pranayama and 3 activity rows (`app-act2.js`).
- v109: + / Fermer on crystal sheet text boxes.
- v110: "Les 12 grandes familles de bienfaits".
- v111: associations folded with +.
- v112: Weather icons `img-wx0` to `img-wx6.webp` replaced by the new rose gold and pearl medallion set (round, 320 px). `img-wx2` (cloud alone) was made from the rain cloud with the drops removed; `img-wx3` is now rain with a grey-blue cloud (no "sun and rain" drawing in the new set). Images and `sw.js` only, no code change.
- v113: Day page (`app-day3.js`): the single "Objectifs" card is replaced by three cards **Entraînement**, **Espagnol** and **Méditation**; each shows its icons (faded when not ticked, lit when ticked) and has its own auto-growing notes zone (`dday.ne` / `ns` / `nm`, saved with `dsave()`). Locked pages (cadenas) also freeze these notes. `app-day3.js` and `sw.js` at v113.
- v114: pastel palette for time statistics (`app-cal2.js`).
- v115: `app-crystals0.js` and `app-crystals2.js` put back in `sw.js`.
- v116: the same two files put back in `index.html`; all map files merged into this one.

- v117. Backup screen simplified: Sauvegarder downloads one zip (no parts, no share window); Restaurer still accepts old multi-part and json backups. `app-photos.js` edited.
