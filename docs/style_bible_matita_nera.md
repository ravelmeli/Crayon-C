# Style Bible — Matita Nera (v1, 13 déc. 2026)

Sources : références Paper Billions **A** (Musk, 23:43), **B** (Oracle, 21:02), **C** (Buffett, 22:53), dans le scratchpad (non versionnées).
Méthode :
- `rea-video decompose` sur les 3 premières minutes de chaque vidéo (la vidéo entière dépasse la mémoire du conteneur) ;
- transcription Whisper des 95 premières secondes ;
- planches de contact (1 image / 30 s) et gros plans en résolution native, regardés un par un ;
- luminosité mesurée à 1 image/s ;
- mesures déjà faites dans `docs/analisi_riferimento_paper_billions.md`.

Les preuves sont notées `[A 8:00]`, c'est-à-dire vidéo + moment. **v6** = notre extrait Parmalat v6, l'étalon actuel.

## Chiffres de référence

| Mesure | A | B | C | v6 |
|---|---|---|---|---|
| Coupes/min, vidéo entière | 11,3 | 8,7 | 11,2 | — |
| Coupes/min, **3 premières min** (rea-video) | **27,7** | **22,0** | **25,0** | 13,6 |
| Durée moyenne d'un plan, 3 premières min | 2,2 s | 2,7 s | 2,4 s | 3,6 s (médiane) |
| Luminosité moyenne / % nuit (Y < 75) / % très clair (Y > 120) | 110 / 23 % / 45 % | 128 / 10 % / 63 % | 99 / 34 % / 33 % | 113 / 16 % / 47 % |
| Effets sonores / min, 3 premières min | 15,3 | 17,0 | 15,3 | ~31 (dont 25 clics) |
| Répartition des effets | pop 38 %, ding 43 %, clic 15 %, whoosh 2 % | pop 41 %, ding 43 %, clic 10 % | pop 41 %, ding 41 %, clic 11 % | clic 80 % |
| Effets posés sur une coupe | ~35 % | ~20 % | ~33 % | 100 % (un clic à chaque coupe) |
| Loudness / LRA | -14,9 / 3,6 | -15,0 / 3,8 | -14,9 / 3,5 | -14,6 / ~3 |
| Musique | tapis continu, ~-36 dB entre les phrases | tapis 83 BPM, Fa majeur, bibliothèque | tapis continu | tapis procédural |

---

## 1. Narration et formule de script

**Accroche (0–5 s) = un paradoxe en une phrase, dit sur une image forte.**
- « Warren Buffett was never who he seemed… sat America's real Federal Reserve » `[C 0:00–7]`
- « This is Oracle. And Oracle has a huge problem » `[B 0:00]`
- « My mind is a storm… » : une citation du sujet `[A 0:00]`

**Cold open de 60 à 95 s, structuré ainsi :**
1. Le paradoxe.
2. 3 ou 4 questions courtes en rafale, chacune à 1–2 s par plan : « Who is he really? Where did he come from? Is he a genius? Or lucky? » `[A 0:09–14]`.
3. Une preuve chiffrée en rythme ternaire : « Seven years late. Still in orbit. » `[A 0:18–23]`.
4. Un **mini-sketch à deux voix** qui fait l'avocat du diable : « Come on, he's relatable. » / « Right, the guy… » `[C 0:39–58]` ; « Relax. OpenAI signed the deal. » / « Wait, who pays Oracle? » `[B 0:19–27]`.
5. L'enjeu : « what breaks now that he is gone » `[C 1:27]`.
6. Le **dispositif de la vidéo** annoncé à voix haute : la grille de tampons LATE BUT REAL / LIFELINE / BROKEN appliquée à chaque promesse `[A 0:33–47]`, ou la mèche qui raccourcit jour après jour `[B 1:05–1:20]`.
7. Une transition vers le chapitre 1 : « The habit that made a trillionaire starts on the first page. » `[A 0:47]`.

**Ouverture du chapitre :** lieu + année, en deux phrases sèches. « Pretoria, South Africa. 1984. » `[A 0:57]` · « Two years ago, Larry Ellison… » `[B 0:38]`. Ensuite, un chiffre à surveiller, nommé tel quel : « Watch that number. » `[A 1:08]`.

**Durée des beats :**
- 1 phrase = 1 plan.
- 1,5–3 s dans le cold open.
- 3–5 s ensuite (médiane 3,4–4,7 s sur la vidéo entière).
- Un **plan tenu de 8–9 s** marque chaque moment clé `[C 2:00, 2:15]`.

**Ton :**
- Pince-sans-rire, phrases de 6 à 12 mots, présent de narration.
- Chiffres concrets ramenés à une échelle humaine : « $16 every second » `[C 0:26]`.
- Antithèses : « Regular folks like to look richer… Billionaires love looking poorer » `[C 1:01]`.

**Métaphores visuelles :** une grande image littérale par chapitre.
- Une mèche de dynamite sur une carte des jours `[B]`.
- Un registre de comptes avec tampons `[A 6:30, 8:30]`.
- Une tour de billets lumineuse « $350B » `[C 1:00]`.
- Buffett dans son bain pendant que la ville brûle derrière la fenêtre `[C 17:30]`.
- Des dominos de prêteurs `[C 7:30]`.

**Chute ironique :** retour au dispositif du cold open (le registre complet `[A 20:30]`), puis l'écran de fin.

**Cartes noires :** une phrase en écriture manuscrite blanche, tapée lettre à lettre, sert de respiration entre deux séquences, environ toutes les 2–3 min. Exemples : « The Three Walls » `[A 18:30]`, « for a five-minute head » `[C 17:00]`.

**Appel à l'abonnement :** une pop-up « SUBSCRIBED » avec curseur vers 8 min `[A 8:00]`, puis une carte de fin « SUBSCRIBE + WATCH THIS NEXT » `[C 22:30]`.

→ **Pour nous :**
- Gabarit de script `docs/script.md` : accroche paradoxe, questions en rafale, preuve ternaire, sketch avocat du diable, enjeu, dispositif.
- Un **dispositif récurrent par vidéo** (pour Parmalat : la grille « VERO / FINTO » sur chaque chiffre de bilan).
- `card` réservé aux respirations ; un `skit` dans le cold open.

## 2. Personnages bâtons 2D

**Proportions :** voir les gros plans `[A 8:00, 12:00]` et `[C 4:30, 9:00]`.
- Tête ronde ≈ 38–42 % de la hauteur totale.
- Corps en **œuf ou haricot**, vêtement plein, sans cou.
- Jambes et bras en **trait simple**, avec des mains en 3 petits traits.
- Pieds = petits ovales noirs.

**Trait et ombrage :**
- Contour brun-noir d'environ 2,5–3 px à 720p, soit 4 px à 1080p, d'épaisseur constante.
- Ombre propre douce sur la moitié de la tête opposée à la lumière (dégradé, pas une teinte plate).
- **Barbe de 3 jours** en zone grise transparente.
- Joues roses légères.
- Ombre portée = ellipse floue sous les pieds.

**Visage :** petits yeux ronds, souvent avec lunettes ; sourcils = traits épais inclinés pour l'émotion ; bouche minuscule (« o » pour la surprise `[C 9:00]`).

**Bibliothèque d'expressions :** neutre, sourire fermé, surprise « o », plissé, sourcils froncés (colère), yeux mi-clos (blasé).

**Tenue et accessoires :**
- Le costume identifie le personnage : costume bleu nuit + cravate rouge, casque de chantier, chemise à fleurs `[A 2:30]`.
- Un accessoire signature récurrent : canette de Cherry Coke `[C]`.

**Animation :**
- Membres « nouilles » qui ondulent.
- **Squash & stretch** sur les sauts : le personnage s'étire et ses jambes se croisent `[A 8:00]`.
- Flou de mouvement sur les gestes rapides.

**Gags superposés :** gouttes de sueur, ampoule (idée) `[C 17:30]`, étoiles, cible « on time » `[A 0:00]`.

→ **Écart v6 :**
- Notre rig (`rig/Character.tsx`) a déjà le corps en œuf, les joues, les expressions smug/puff, la synchro labiale et les gestes sur les mots forts.
- **Manquent :**
  - ombrage en dégradé sur la tête et le corps (gradient radial vers le côté sombre) ;
  - barbe de 3 jours en option de tenue ;
  - squash & stretch sur les sauts et les entrées ;
  - flou de mouvement sur les gestes ;
  - un accessoire signature par personnage principal.

## 3. Monde peint et 3D (prêt pour `@remotion/three`)

**La 3D est rare et toon.** Le monde est à 90 % 2D en aplats avec de douces textures papier ou bois.

La 3D sert aux **plans héros** :
- serre ou usine en grille lumineuse « 5,000 A WEEK » `[A 12:30]` ;
- tour d'échafaudage avec grue ;
- table de réunion en néon froid `[C 11:30]`.

**Géométrie :** volumes simples (boîtes, cylindres, cônes), sans détail fin. Grilles et répétitions (`InstancedMesh`) pour l'échelle : rangées de sièges `[A 18:30]`, milliers de figurants `[C 2:00]`.

**Contour :** trait encre uniforme, par coque inversée, déjà en place dans `V3Parts`/`V6Parts`. Lignes de pli seulement sur les arêtes principales (EdgesGeometry, seuil 30°).

**Textures :**
- Canvas procédurales : enseignes et étiquettes de prix.
- Grain de papier léger (bruit 3 %) sur les grands aplats.
- Matériaux `meshToonMaterial` à 3 paliers.

**Effets :**
- Lueur émissive verte ou dorée sur les objets-argent : billets, tour « $350B », coffre « FLOAT » `[C 1:00, 5:30]`.
- Flammes en aplats orange `[C 17:30]`.
- Fumée = sphères blanches qui s'élargissent (comme notre usine v6).
- Poussière ou confettis en particules plates.

**Quand passer en 3D :**
- Une révélation d'échelle (combien, à quelle taille).
- Une métaphore-objet centrale.
- Un mouvement de grue ou un survol.
- Au plus **1 ou 2 plans par chapitre**.

## 4. Lumière, ombres et post-traitement

**Alternance jour / nuit :**
- C compte 34 % de plans de nuit, A 23 %, B 10 %.
- Les nuits sont **bleu-violet** avec des **lumières pratiques chaudes** : lampes de banquier vertes, abat-jour, fenêtres d'immeubles allumées `[C 8:30, 9:00]`.
- Les jours sont crème ou ciel en dégradé, avec des couchers de soleil roses `[A 5:00]`.

**Contraste chaud / froid :**
- Une lampe chaude (#FFD27A) dans une pièce bleue (#1E2A48).
- Le chaud tombe sur le sujet, le froid sur le fond (mesuré par rea-video : sources mixtes, 3000–4000 K sur le sujet).

**Ombres :**
- Flaques de lumière elliptiques sous les lampes, sur la table et le sol `[C 8:00, 9:00]`.
- Ombre de contact floue sous chaque personnage et objet.
- Pas d'ombres portées dures directionnelles en 2D.

**Lueurs :** halo additif autour des lampes, écrans et néons (bloom ≈ seuil 0,8, intensité 0,6, rayon moyen). Les objets lumineux restent les plus clairs de l'image.

**Brume :** voile léger sur les plans lointains de ville (à confirmer image par image). Profondeur de champ : fond légèrement flou sur les plans moyens (rea-video : « background slightly soft »).

**Étalonnage :**
- Naturel et chaud, saturation normale.
- Rendu 3D en ACES Filmic, exposition 1,0.
- Luminosité moyenne cible **100–115**, à doser selon l'histoire : plus sombre pour une histoire de chute (C), plus claire pour la tech (B).
- Vignette légère.

→ **Écart v6 :**
- Nos nuits sont un voile bleu global plus des flaques de lumière : correct.
- **Manquent :**
  - les lampes et fenêtres allumées **dessinées dans le décor**, des nuits « construites » plutôt qu'un filtre ;
  - le bloom sur les objets lumineux ;
  - une part de nuit plus forte pour Parmalat (histoire de chute : viser environ 30 %) ;
  - le flou de fond sur les plans moyens.

## 5. Cadrage, caméra, habillage et son

**Format :**
- 16:9, sujet au tiers ou centré.
- HUD dans les coins : étiquette d'histoire en haut à gauche, calendrier détachable pour la date `[C 9:00 « AUG 1991 18 SUN »]`.
- Zones sûres : 5 % sur les bords.
- Pour les Shorts 9:16 : tout le texte dans les 60 % centraux en hauteur (hors interface en bas).

**Caméra :**
- rea-video mesure « caméra en mouvement 100 %, mouvement typique : push-in ».
- Chaque plan bouge : push-in lent (zoom de 5–10 % par plan), panoramique latéral entre deux personnages ou deux lieux, grue verticale en 3D.
- Plans tenus de 8–9 s sur les moments clés, en push-in très lent.
- Mouvements utiles selon `shot-director` :

| Mouvement | Effet | Usage |
|---|---|---|
| Push-in | tension | révélation d'un chiffre |
| Pull-back / reveal | échelle | foule, tour de billets |
| Whip pan | changement de lieu | cold open uniquement |
| Dutch tilt léger (5–8°) | malaise | fraude, panique |
| Macro sur objet | preuve | document, étiquette de prix |

**Transitions :**
- Coupes franches dans 90 % des cas.
- Fondu au noir autour des cartes noires (0,5 s).
- Volet ou balayage rare.
- Loupe ou cadre dans le cadre pour passer d'une époque à l'autre `[C]`.

**Habillage :**
- **Pas de sous-titres mot à mot** dans les 3 vidéos longues. Le texte vit **dans le monde** : étiquettes de prix suspendues `[C 0:30 « $31,500 · 1958 »]`, tampons BROKEN / LATE BUT REAL `[A 0:30]`, panneaux et enseignes, plaques nominatives à empattements « MR. BUFFETT » `[C 9:00]`.
- Citations dans une **boîte sombre arrondie**, texte manuscrit blanc, attribution en petites capitales jaunes `[C 9:00]`.
- Cartes noires manuscrites tapées.
- Pour nos **Shorts 9:16** seulement : sous-titres mot à mot qui apparaissent un par un, centrés, mot fort surligné.

**Son :**
- Tapis musical continu, jamais de silence, à environ -16/-20 dB sous la voix.
- **~15 effets/min**, dont environ 40 % de *pops* (apparitions d'objets ou de texte) et 40 % de *dings* (chiffres, tampons, idées).
- Clics rares (~12 %) et presque pas de whoosh (1 sur 143 effets) : c'est cohérent avec la décision de supprimer le whoosh.
- Un effet sur seulement **20–35 % des coupes** : le son suit un **événement à l'image** (objet qui apparaît, tampon, chiffre), pas la coupe elle-même.
- Variété : 18 à 31 sons différents en 3 minutes.

---

## Écarts restants v6 → référence (par impact visible)

| # | Écart | Preuve | Traduction dans notre code | Effort |
|---|---|---|---|---|
| 1 | **Cold open trop lent** : 13,6 coupes/min contre 22–28 | rea-video, 3 premières min | Plans de 1,5–3 s jusqu'au titre, questions en rafale (1 plan par question), puis 3–5 s après le titre | faible |
| 2 | **Trop de clics, pas assez de pops et dings** ; un effet sur chaque coupe | rea-video, effets | `dumpsfx.ts` : effet seulement sur les événements à l'image (apparition → pop, chiffre/tampon → ding), clic sur ~10 % des coupes ; ~15/min ; 3 nouvelles prises earshot de « ding » | faible |
| 3 | **Nuits filtrées plutôt que construites** ; part de nuit trop faible pour une histoire de chute | `[C 8:30–9:00]` | Variantes de nuit des décors (fenêtres allumées, lampes de banquier, abat-jour) dans `V5Parts`/`V6Parts` ; ~30 % de nuit | moyen |
| 4 | **Pas de dispositif récurrent annoncé** (registre/tampons, mèche) | `[A 0:33]`, `[B 1:05]` | Template `ledger` (registre et tampons VERO/FINTO) réutilisé à chaque chiffre clé | moyen |
| 5 | **Ombrage des personnages plat** | gros plans A/C | `Character.tsx` : dégradé radial sur la tête et le corps, barbe de 3 jours, flou de mouvement sur les gestes | moyen |
| 6 | **Pas de bloom sur les objets lumineux** | `[C 1:00, 5:30]` | `drop-shadow` ou flou additif sur les éléments `glow` en 2D ; `EffectComposer` + `Bloom` en 3D | faible |
| 7 | **Citations sans boîte dédiée** | `[C 9:00]` | Template `quote` : boîte sombre arrondie, manuscrit blanc, attribution jaune | faible |
| 8 | **Moins de figurants et d'effet d'échelle** | `[C 2:00]`, `[A 18:30]` | `InstancedMesh` 3D ou foules SVG en tuiles pour les épargnants (135 000) | moyen |
| 9 | **Squash & stretch et flou de fond absents** | `[A 8:00]`, rea-video | Entrées et sauts étirés sur 4 images ; `Layer blur` sur l'arrière-plan des plans moyens | faible |
| 10 | Plaques nominatives et calendriers détachables | `[C 9:00]` | Composant `NamePlate` à empattements ; `YearTicker` en version calendrier « JOUR / MOIS » | faible |

**Verrouillé :**
- les 5 chiffres cibles : 22–28 coupes/min dans le cold open, 11 ensuite ; 15 effets/min ; luminosité 100–115 avec 25–35 % de nuit ; -15 LUFS ;
- le texte dans le monde (pas de sous-titres en vidéo longue) ;
- un dispositif récurrent par vidéo.
