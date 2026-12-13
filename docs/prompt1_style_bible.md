# Prompt 1 — Style Bible Matita Nera (adapté)

Tu es directeur créatif et directeur technique d'animation pour la chaîne documentaire **Matita Nera** (vidéos en italien, 16:9 de 10 min et Shorts 9:16 de ~1:20). Notre moteur est **Remotion 4** : personnages bâtons en **SVG** (`rig/Character.tsx`), décors 2D en couches parallaxe (`camera/Camera.tsx`, `sets/`), plans **3D toon** via `@remotion/three` (contour encre par coque inversée, rendu `--gl=angle`), effets sonores **earshot**, VO italienne transcrite par Whisper. Le standard actuel est **Parmalat v6** (`parmalat-v6-it/`).

## Matériel de référence (déjà téléchargé, ne pas re-télécharger)
- A — Musk : `scratchpad/refdl/a.mp4`
- B — Oracle : `scratchpad/refdl/b.mp4`
- C — Buffett (suite des deux autres) : `scratchpad/refdl/c.mp4`
- Analyse existante à compléter, pas à refaire : `docs/analisi_riferimento_paper_billions.md`

## Méthode
1. Passe les 3 fichiers dans **`rea-video decompose`** (découpage plan par plan, type d'image, habillage, voix/musique/effets sonores et à quelle image chaque effet est calé, rythme de coupe), puis dans **`/watch`** (images clés horodatées + transcription).
2. Extrais tes propres images aux moments clés avec ffmpeg et **regarde-les** : chaque règle de la bible doit citer sa preuve (vidéo + timecode, ou mesure).
3. Mesure ce qui se mesure : plans/min, durée médiane d'un plan, luminosité moyenne, LUFS et LRA, densité d'effets sonores, part de plans 3D, part de plans de nuit.
4. Pour chaque règle, compare avec **notre v6** et indique l'écart, puis **comment le traduire dans notre code** (paramètre de beat, template, composant, shader…).

## Livrable : `docs/style_bible_matita_nera.md`, concis et technique, 5 sections
1. **Narration & formule de script** : accroche (0–5 s) et cold open, durée des beats (2–5 s), chapitres d'une vidéo de 10 min et structure d'un Short, ton du narrateur (pince-sans-rire), métaphores visuelles, chute ironique, fréquence des sketches à deux personnages, appel à l'abonnement.
2. **Personnages bâtons 2D** : proportions (tête/corps), épaisseur et couleur du trait, ombrage, joues, bibliothèque d'expressions, lisibilité des tenues et accessoires, membres « nouilles », squash & stretch, gags superposés (sueur, étoiles, points d'interrogation), synchro labiale, gestes sur les mots forts.
3. **Monde peint 3D (prêt pour @remotion/three)** : style de géométrie, contours encre et lignes de pli, textures peintes ou procédurales (canvas), effets stylisés (fumée, étincelles, eau, chaleur), et quand utiliser un plan 3D plutôt que 2D.
4. **Lumière, ombres & post-traitement** : contraste chaud/froid, alternance jour/nuit, direction des ombres, lumières pratiques (lampes, néons, écrans), brume atmosphérique, seuils de bloom, profondeur de champ en macro, tone mapping ACES, étalonnage global (saturation, contraste, luminosité cible).
5. **Cadrage, caméra & sous-titres** : zones sûres 16:9 et 9:16, angles et mouvements de caméra justifiés avec **`shot-director`** (push-in, Dutch tilt, macro, whip zoom, panoramique entre deux lieux), transitions, habillage (étiquette d'histoire, captions manuscrites en bas à gauche vs sous-titres mot à mot : trancher d'après les références), son associé (schéma d'effets sonores sans whoosh, ambiances).

Termine par un tableau **« écarts restants v6 → référence »**, classé par impact visible, avec un effort estimé pour chacun.

**STOP après la Style Bible.** Confirme que le style est verrouillé, résume les 5 règles les plus importantes, puis demande-moi le **Prompt 2** pour lancer la production.
