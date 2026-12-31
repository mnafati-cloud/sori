# MAINTENANCE.md — Manuel de maintenance de Sori

> **À qui s'adresse ce manuel.** À un mainteneur (humain ou IA) qui ne connaît pas le projet.
> Suis les recettes **à la lettre**, dans l'ordre, sans improviser. Chaque recette est une
> checklist : coche chaque case avant de passer à la suivante. Si une étape échoue et que le
> manuel ne dit pas quoi faire : **arrête-toi et n'envoie rien**. Un repo non poussé ne casse rien.
>
> **Le fait central qui gouverne tout** : la progression de l'utilisateur (des mois de révisions)
> vit dans le localStorage de SON téléphone Android. Les seuls filets sont l'export manuel
> OneDrive et la sauvegarde cloud quotidienne (dépôt privé `sori-data`, recette R15). Le repo
> est sans état. Une release ratée se répare en 5 minutes par un revert. Une progression
> détruite est irrécupérable. Toutes les règles découlent de ça.

---

## Sommaire

**v212 — Cartes à l'oreille dans Réviser (mots seuls).**
- Une partie des cartes « coréen → sens » (`recrev`) est posée par le SON SEUL : `exoEar` (app.js), kind `ear`.
  Toucher = mot écrit ; toucher encore = sens et notes. Aucune carte ajoutée à la session.
- Choix : `docs/ear.js` (pur). Mot au stade 5, S et intervalle ≥ 4 j, sans échec récent, hors ennemies, MP3 présent, et
  `(ok+ko)%4===0` : une rencontre `recrev` sur deux, sans hasard. `soundKey` écarte les mots de même prononciation
  (빛/빗/빚, 매일/메일, 낫다/낮다). Une carte ratée ou en consolidation n'est pas redemandée au son dans la session.
- Notes : toujours Encore / Difficile / Bien, même si la notation à 4 boutons est coupée (Difficile = reconnu
  seulement à l'écrit). Plafond Bien, comme `recrev`. `tools/fsrs_fit.py` lit la note `ear` telle quelle.
- « Pas de son » remet l'écrit pour la session (`ST.sess.ne`) ; réglage `ear` (défaut coché). Son coupé ou MP3
  injouable : carte écrite. Tests `tests/ear.test.mjs` et `tools/ear_smoke.cjs`.
- À relire après 2-3 semaines : `log[jour].k.ear` contre `k.recrev`, et la part de notes 2. Les phrases
  d'exemple à l'oreille ne sont pas faites : à proposer seulement si l'exercice plaît. Cache `sori-v212`.

**v211 — Entretien : code, chargement, traductions, documentation.**

- **Réglages** : coller le jeton puis fermer pouvait lever « Failed to execute 'remove' ». Retirer la surcouche ôte le
  focus du champ, ce qui déclenche `change` pendant le retrait. `closeSettings` ne passe plus qu'une fois et le jeton
  reste enregistré dans tous les cas (couvert par `ui_repairs_smoke.cjs`).
- **Code inatteignable retiré d'app.js** : `openPlacement`, `markKnown`, `startBoss`/`bossCandidates`, `renderListen`,
  blocs `SHOW_QUESTS`/`SHOW_EXAM`. `player`, `exam`, `quests`, `structure` et `placement` ne sont plus chargés ni mis en
  cache. Fichiers, tests, identifiants et clés d'état restent en place.
- **Traductions à la source** : la table `GLOSS_FIX` d'app.js devient `tools/gloses.json`, appliquée à `docs/data.js` par
  `tools/apply_gloses.mjs` et par `build_data.py` (recette R2 bis). `story_sens.mjs` lit directement le deck.
- **Accents** : environ 5 500 textes français corrigés (traductions, exemples, notes, mot-à-mot). Contrôle : seuls des
  accents changent, aucun caractère coréen, exemple, niveau ou identifiant n'est modifié.
- **Neuf paires A1-A2 à traduction identique** départagées ; un test interdit le retour d'un doublon à ces niveaux.
- **Illustrations** : la fiche garde la traduction du jour de sa validation ; les tests tolèrent les accents et les
  précisions de `gloses.json`, rien d'autre. Cache applicatif `sori-v211`.

**v210 — 200 illustrations de gestes et d’échanges.**

Le lot `gestes-et-echanges-2026-11-24` couvre 11 mots A1, 24 A2, 61 B1, 57 B2 et 47 C1.
Chaque carte reçoit sa propre scène `pinceau-scenes-v1` en soutien après réponse et dans le dictionnaire.
Le catalogue atteint **4 368 illustrations**, dont 388 questions et 3 980 aides.
Les 200 WebP de 512 × 512 ajoutent 6 994 126 octets (11 884 à 57 138 par scène).
Chaque rendu est relu à 512, 160 et 96 px. Le lot consigne les cinq images refaites.
Hors ligne, le service worker cherche les scripts et les pages directement dans `sori-v210` et les MP3 dans `sori-audio-store`.
Cela évite de parcourir le catalogue d’images pour charger chaque script après une mise à jour.

**v209 — Mesure du rappel et essai sur les nouveaux mots.**

Le téléphone conserve la note FSRS de stabilité à l’indice 2 du journal. Les deux
champs ajoutés en fin de ligne sont la note brute (1 = verdict négatif) et la
série de réussites transmise à la planification (−1 = réponse non comptée).
L’aperçu des notes et leur application partagent le calcul de l’intervalle.
Le fit décode les fautes de saisie depuis la v144 et reproduit le plancher de
stabilité depuis la v148. Pour les anciens exports, le journal des versions borne
ces règles, à défaut la date de publication. La série avant v209 est estimée à
partir du délai observé. Une revue anticipée ou tardive peut fausser cette
estimation. L’annulation restaure le jour de la réponse et le journal même plein.
Le taux à sept jours et la courbe à quatorze jours utilisent la même paire de compteurs.

L’essai répartit les 120 prochains nouveaux mots recto travaillés en FSRS par
paires équilibrées, dans l’ordre de première réponse. Un tirage au sort détermine
le premier groupe de chaque paire. Le groupe témoin suit la session habituelle.
L’autre groupe peut recevoir un rappel oral français → coréen le jour même après
24 autres réponses et au moins 12 depuis le dernier exercice sur ce mot. Il peut
révéler la réponse ou passer. La progression FSRS et la file ordinaire n’avancent
pas sur ce rappel. Un mot dont le rappel supplémentaire n’a pas été présenté
reste analysé dans son groupe d’origine.

Exécuter `node tools/first_recall_report.cjs <export-local.json>` pour lire le bilan
agrégé d’un export standard ou compact. Pour les cartes observables jusqu’à la fin
de J+30, il indique le premier retour espacé, le premier retour après un intervalle
de 8 à 30 jours et le nombre de réponses ordinaires et de rappels supplémentaires
révélés. Le rapport donne les effectifs manquants pour chaque critère. Les relevés
du pilote vivent dans le champ additif `state.firstRecall`, indépendamment de la
rotation du journal. Cache applicatif `sori-v209`.

**v208 — 200 nouvelles illustrations : gestes et nuances.**
Le catalogue passe à **4 168 images** (388 questions et 3 780 aides).
Le lot `gestes-et-nuances-2026-11-20` ajoute 4 mots A1, 21 A2, 53 B1,
56 B2 et 66 C1 avec le profil `pinceau-scenes-v1`, en soutien après réponse
et dans le dictionnaire. Chaque mot possède son image indépendante, revue
à 512, 160 et 96 px. Les 200 WebP ajoutent **7 598 268 octets** ; aucun
ne dépasse 58 288 octets. Les 3 968 anciennes images, associations et recettes
restent identiques. Cache applicatif `sori-v208`, caches média conservés.
200 appels de génération pour 200 images retenues ; aucun appel de reprise.
Validation : 273 tests Node, 5 tests Python, 161 cas FSRS, syntaxe JS et manifeste
vérifiés ; sept suites Chromium réussies. Les 4 168 images sont téléchargées et
relues avec le serveur coupé ; cache conservé après mise à jour, zéro erreur JavaScript.
Deux nouveaux exemples contrôlés à 320 et 390 px ; affichage atomique, IME et clavier validés.
Le téléchargement intégral du test dispose de 120 s : le délai de 30 s s'arrêtait
à 3 252 fichiers sur 4 168 en exécution isolée. Les exigences de complétude,
de conservation du cache et de lecture serveur coupé restent identiques.
Aucun changement de moteur, de seed ou de progression.

**v207 — 200 nouvelles illustrations : gestes et relations.**
Le catalogue passe à **3 968 images** (388 questions et 3 580 aides).
Le lot `gestes-et-relations-2026-11-18` ajoute 2 mots A1, 21 A2, 34 B1,
40 B2 et 103 C1 avec le profil `pinceau-scenes-v1`, en soutien après réponse
et dans le dictionnaire. Chaque mot possède son image indépendante, revue
à 512, 160 et 96 px. Les 200 WebP ajoutent **7 515 232 octets** ; aucun
ne dépasse 59 386 octets. Les 3 768 anciennes images, associations et recettes
restent identiques. Cache applicatif `sori-v207`, caches média conservés.
203 appels : 202 rendus produits, dont deux remplacés après revue, et un échec
de lecture de référence avant génération lors d'une coupure de l'environnement.
Les rejets, la reprise et un PNG récupéré sans régénération sont documentés dans le lot.
Validation : 272 tests Node, 5 tests Python, 161 cas FSRS, syntaxe JS et manifeste
vérifiés ; sept suites Chromium réussies. Les 3 968 images sont téléchargées et
relues avec le serveur coupé ; cache conservé après mise à jour, zéro erreur JavaScript.
Deux nouveaux exemples contrôlés à 320 et 390 px ; affichage atomique, IME et clavier validés.
Aucun changement de moteur, de seed ou de progression.

**v206 — 200 nouvelles illustrations : gestes et usages.**
Le catalogue passe à **3 768 images** (388 questions et 3 380 aides).
Le lot `gestes-et-usages-2026-11-18` ajoute 1 mot A1, 7 A2, 76 B1,
101 B2 et 15 C1 avec le profil `pinceau-scenes-v1`, en soutien après réponse
et dans le dictionnaire. Chaque mot possède son image indépendante, revue
à 512, 160 et 96 px. Les 200 WebP ajoutent **7 144 186 octets** ; aucun
ne dépasse 62 712 octets. Les 3 568 anciennes images, associations et recettes
restent identiques. Cache applicatif `sori-v206`, caches média conservés.
200 appels de génération pour 200 images retenues ; aucun appel de reprise.
Validation : 271 tests Node, 5 tests Python, 161 cas FSRS, syntaxe de tous les JS
et manifeste vérifiés ; sept suites Chromium réussies. Les 3 768 images sont
téléchargées et relues hors connexion avec le serveur coupé ; cache conservé
après mise à jour. Deux nouveaux exemples vérifiés à 320 et 390 px, aucune
erreur JavaScript. Aucun changement de moteur, de seed ou de progression.

**v205 — Ne jamais différer une validation pendant la composition coréenne.**
Le tap explicite termine la composition par `blur()` puis vérifie immédiatement
son état avant de lire le champ. Si le navigateur n’a pas terminé la composition,
aucune validation n’est mise en attente : finir une syllabe ultérieurement ne peut
pas soumettre une réponse sans nouveau geste. Ce correctif retire une course entre
le clic et `compositionend` détectée par la CI v204 dans la suite images.
Même règle dans les quatre modules de saisie ; contrôles d’IME conservés.
Cache applicatif `sori-v205` ; comportement mobile et données inchangés.
Validation : 270 tests Node et syntaxe JS verts ; suites images, production,
interface et clavier relancées avec succès. Le test clavier couvre désormais
explicitement une composition qui survit au blur, sans soumission différée.

**v204 — Valider une réponse sans refermer le clavier mobile.**
`keyboard.js`, installé par `app.js`, adapte temporairement la hauteur de l’app
à `visualViewport.height` et à son décalage, avec repli sur le redimensionnement
classique. Le viewport demande aussi `interactive-widget=resizes-content` aux
navigateurs compatibles. Les champs et actions des exercices écrits, images,
phrases, conversations et signalements restent groupés ; le contenu reste
scrollable. Les onglets s’effacent lorsque le clavier réduit la zone disponible.
Le zoom par pincement reste natif, et la mise en page normale revient après
validation ou retrait du champ.

Le tap conserve le bouton sous le doigt jusqu’au clic. Une validation explicite
termine la composition IME avant de lire la réponse ; Entrée pendant la composition
ne soumet rien. Entrée valide sinon, Maj+Entrée conserve le retour à la ligne dans
les phrases/conversations. Une réponse vide reste en saisie. La validation ferme
le clavier pour lire le retour ; une phrase à corriger conserve son texte sans
reprendre automatiquement le focus. Aucun changement de notation ou de stockage.

Validation : 270 tests Node, syntaxe JS, 5 tests Python, 161 cas FSRS et manifeste
(3 568 images) vérifiés. Sept suites Chromium : sauvegarde, production, interface,
progression, images, téléchargements et nouveau `tools/keyboard_smoke.cjs`.
Ce dernier vérifie les contrôles réellement cliquables à 320 et 390 px, le clavier
superposé, le décalage du viewport, le repli sans VisualViewport, le tap, Entrée,
la composition coréenne, le signalement et le nettoyage après navigation.
Les géométries de clavier sont simulées : le clavier système Android/iOS lui-même
nécessite encore un essai sur téléphone. Cache applicatif `sori-v204`, module
précaché pour fonctionner aussi hors connexion ; caches média conservés.


**v203 — 200 nouvelles illustrations : gestes et situations.**
Le catalogue passe à **3 568 images**, avec 7 nouveaux mots A2, 75 B1,
41 B2 et 77 C1. Le lot `gestes-et-situations-2026-11-13` conserve le style 2
au pinceau sur fond noir et l’usage `support` : aide après réponse et dans
le dictionnaire. Les 200 WebP de 512 × 512 ajoutent **7 229 336 octets** ;
aucun ne dépasse 53 304 octets. Les 3 368 anciens assets et leurs recettes
restent identiques.

Prompts, référence de style, provenance, hashes et revues à 512, 160 et 96 px
sont versionnés dans l’inventaire, le lot et `tools/images/reviews/`.
202 générations individuelles ont produit les 200 images retenues :
`부족하다` a été refait après une théière flottante et `신라` pour corriger
la forme de l’observatoire Cheomseongdae. Les deux reçus de rejet sont conservés.

Le test du nouveau lot vérifie les sens, niveaux, assets distincts, revues
et exclusion des questions notées. Cache applicatif `sori-v203` ; caches média,
identifiants, planification et progression conservés. Procédure : `IMAGES.md`.
Validation : **270 tests Node**, 5 tests Python, 161 cas FSRS, syntaxe JS et
manifeste vérifiés ; six suites Chromium réussies. Les 3 568 images sont
téléchargées puis disponibles hors connexion, serveur coupé, avec conservation
du cache média après mise à jour et aucune erreur JavaScript. Deux nouvelles
illustrations sont aussi vérifiées dans l’app à 390 et 320 px, sans débordement
horizontal ni notation à la simple révélation.

**v202 — Distinguer les quatre « bien sûr / évidemment ».**
Les fiches 물론, 당연히, 그럼요 et 당연하죠. avaient des traductions françaises
quasiment identiques. Leurs consignes précisent désormais, avant toute réponse,
l’admission d’un fait (« certes… mais… »), le caractère normal ou attendu,
l’accord poli ou l’évidence partagée. Ces indications passent par `GLOSS_FIX` (`tools/gloses.json` depuis v211),
avant la création des versos, et s’appliquent aussi au dictionnaire.

Quatre notes comparatives expliquent les recoupements réels, sans présenter les
expressions comme des traductions exclusives. Correction ponctuelle de `extra.js`
par la recette R2 ; les exemples coréens, gloses, audios, niveaux et identifiants
restent identiques. Un accent français est corrigé dans l’exemple de 물론.
Cache applicatif `sori-v202` ; progression et caches média conservés.

Validation : 269 tests Node ; syntaxe et intégrité du contenu vérifiées.
Le test Chromium des distinctions lexicales couvre les quatre consignes avant
révélation, les deux versos écrits, le QCM, les notes et le dictionnaire,
y compris l’affichage sur un téléphone de 320 px, sans erreur JavaScript.
Les suites navigateur de sauvegarde/restauration, production de phrases et
progression passent également, avec export et reprise hors connexion.

**v201 — 200 nouvelles illustrations : gestes et vie courante.**
Le catalogue passe à **3 368 images**, avec 23 nouveaux mots A1, 66 A2,
37 B1, 17 B2 et 57 C1. Le lot `gestes-et-vie-courante-2026-11-07` conserve
le style 2 au pinceau sur fond noir et l’usage `support` : aide après réponse
et dans le dictionnaire. Les 200 WebP de 512 × 512 ajoutent
**6 754 438 octets** ; aucun ne dépasse 52 156 octets.
Les 3 168 anciens assets et leurs recettes restent identiques.

Prompts, référence de style, provenance, hashes et revues à 512, 160 et 96 px
sont versionnés dans l’inventaire, le lot et `tools/images/reviews/`.
202 appels ont produit les 200 images retenues : le thé a été refait après
un premier rendu avec une théière flottante. Le refus du fournisseur pour
`삼키다` est conservé sans relance ; `중심` complète le lot.
Les deux décisions et leurs reçus sont conservés.

Le test du nouveau lot vérifie les sens, niveaux, assets distincts, revues
et exclusion des questions notées. Cache applicatif `sori-v201` ; caches média,
identifiants, planification et progression conservés. Procédure : `IMAGES.md`.
Validation : **269 tests Node**, 5 tests Python, 161 cas FSRS, syntaxe JS et
manifeste vérifiés ; six suites Chromium réussies. Les 3 368 images sont
téléchargées puis disponibles hors connexion, serveur coupé, avec conservation
du cache média après mise à jour et aucune erreur JavaScript.

**v200 — 200 nouvelles illustrations : gestes et contextes.**
Le catalogue passe à **3 168 images**, avec 81 nouveaux mots B1, 64 B2 et 55 C1.
Le lot `gestes-et-contextes-2026-11-06` conserve le style 2 au pinceau sur fond noir
et l’usage `support` : aide après réponse et dans le dictionnaire.
Les 200 WebP de 512 × 512 ajoutent **6 120 584 octets** ; aucun ne dépasse
52 936 octets. Les 2 968 anciens assets et leurs recettes restent identiques.

Prompts, référence de style, provenance, hashes et revues à 512, 160 et 96 px
sont versionnés dans l’inventaire, le lot et `tools/images/reviews/`.
201 générations individuelles ont produit les 200 images retenues : le premier
rendu de `버려지다` a été remplacé à cause de pictogrammes de recyclage non conformes
au style demandé. Son reçu rejeté est conservé. Deux PNG renvoyés directement
par l’outil ont été récupérés sans nouvelle génération ni retouche.

Le test du nouveau lot vérifie les sens, niveaux, assets distincts, revues et
exclusion des questions notées. Cache applicatif `sori-v200` ; caches média,
identifiants, planification et progression conservés. Procédure : `IMAGES.md`.
Validation : **268 tests Node**, 5 tests Python, 161 cas FSRS, syntaxe JS et
manifeste vérifiés ; six suites Chromium réussies. Les 3 168 images sont
téléchargées puis disponibles hors connexion, serveur coupé, avec conservation
du cache média après mise à jour et aucune erreur JavaScript.

**v199 — 200 situations de construction de phrases.**
Le corpus passe de 50 à 200 situations, vingt par objectif. Les 150 ajouts
varient actions, personnes, lieux, moments et portée des particules. Les anciens
identifiants, consignes et réponses restent stables. Le correcteur hors ligne
accepte davantage de formes relues : registres, action en cours, ordre des
compléments, verbes décomposés, formes respectueuses et équivalents lexicaux.
Une formulation hors corpus affiche toujours immédiatement l’exemple sans note.

`production-data.js.vocabulary` relie les prérequis aux fiches du sens voulu :
les homonymes ne débloquent plus une situation. Les formes acquises de 먹다
« manger » et la fiche 기차역 « gare » sont reconnues. Les suspensions restent
respectées. Progrès affiche le nombre de situations disponibles par objectif.

La rotation conserve un historique compact additif `skills[objectif].seen`
(suffixes d’ids durables, au plus 40 par objectif). Deux places sur trois
privilégient les contextes absents de cet historique, la troisième reprend le
plus ancien disponible ; aucun doublon immédiat si un autre contexte existe.
Les anciennes traces sont reprises sans réécrire les scores ni inventer des
tentatives. Quatre phrases par jour, intervalles, premier verdict et notation
du vocabulaire restent inchangés. Voir [PRODUCTION.md](PRODUCTION.md).

Validation : **267 tests Node**, syntaxe JS, contrôle des 50 anciennes situations
et de leurs formulations ; suites Chromium production et sauvegarde réussies
(IME, six thèmes, 320/412 px, nouveaux contextes hors connexion, reprise,
annulation, export/import et cloud simulé). Captures relues. Simulation d’un an
de reprises avec les 200 contextes sous 10 Ko pour l’état de production.
Cache `sori-v199`, caches média conservés.

**v198 — 200 nouvelles illustrations : gestes, scènes et culture coréenne.**
Le catalogue passe à **2 968 images**, avec 137 nouveaux mots B1 et 63 B2.
Le lot `gestes-et-scenes-2026-11-04` conserve le style 2 au pinceau sur fond noir
et l’usage `support` : aide après réponse et dans le dictionnaire.
Les 200 WebP de 512 × 512 ajoutent **6 066 438 octets** ; aucun ne dépasse
53 970 octets. Les 2 768 anciens assets et leurs recettes restent identiques.

Prompts, référence de style, provenance, hashes et revues à 512, 160 et 96 px
sont versionnés dans l’inventaire, le lot et `tools/images/reviews/`.
202 générations individuelles ont produit les 200 images retenues : les premiers
rendus de `놓치다` (bus semblant arriver) et `따라오다` (accueil au portail)
ont été remplacés pour rendre les actions correctes. Les reçus rejetés sont conservés.
Le test du nouveau lot vérifie les sens, niveaux, assets distincts, revues et
exclusion des questions notées. Cache applicatif `sori-v198` ; caches média,
identifiants, planification et progression conservés. Procédure : `IMAGES.md`.
Validation : **261 tests Node**, 5 tests Python, 161 cas FSRS, syntaxe JS et
manifeste vérifiés ; six suites Chromium réussies. Les 2 968 images sont
téléchargées puis disponibles hors connexion, serveur coupé, avec conservation
du cache média après mise à jour et aucune erreur JavaScript.

**v197 — découverte et maîtrise à 100 %, graphique global.**
Le repère de 80 % est supprimé. Chaque catégorie présente deux mesures sur son
contenu complet : cartes abordées (`stage >= 1`) et cartes maîtrisées (`stage >= 4`).
Les prochaines nouvelles cartes suivent la première catégorie introduisible de
la file réelle ; aucune obligation de maîtriser toute une catégorie avant de
découvrir la suivante. Les pourcentages ne s'arrondissent pas à 100 % avant que
toutes les cartes concernées le soient. Aucun acquis ni identifiant n'est modifié.

Le graphique montre par défaut la variation nette du nombre de cartes maîtrisées,
toutes catégories confondues, avec un sélecteur A1/A2/B1/B2/C1. Il conserve les
baisses, distingue les relevés absents avec « · » et explique les séries stables.
Le filtre est local au rendu, sans nouveau réglage ni écriture de progression.
Les relevés `ST.lvlhist` restent inchangés : même mise à jour du jour depuis v196,
aucune réécriture du passé.

Deux projections distinctes : **tout aborder** et **tout maîtriser**. L'app fournit
à `progress.js` les candidats de `ENGINE.pickNew(..., Infinity, false, newRank)`
dans l'ordre du moteur, avec leurs paires recto/verso. `introductionPlan` simule
uniquement leur introduction à quota quotidien plein (même fenêtre de candidats
et règle de paires que `introduceCards`), sans simuler les réponses ni modifier
la file. Les dernières cartes A2 restent donc comptées dans le délai B1, même
au-delà de l'ancien repère de 80 %. Les révisions prioritaires et les pauses
peuvent rallonger ce délai ; l'interface explicite cette hypothèse. La maîtrise
projette le gain net récent sur le cumul des cartes actives restant à consolider
jusqu'à la catégorie, avec le délai de découverte comme plancher : ces deux
activités avancent en parallèle et leurs durées ne s'additionnent pas.

Les cartes suspendues restent dans les totaux et gardent leur état. Si elles
empêchent un objectif à 100 %, la ligne indique le nombre à réactiver au lieu
d'annoncer une date impossible. Une suspension dans A2 ne bloque pas artificiellement
la découverte de B1 : la file réelle l'exclut déjà. Introduction à zéro, quota
insuffisant pour une paire et rythme de maîtrise nul/inconnu ont des états dédiés.
Pas de modification de FSRS, des notes ni de la sélection des exercices.
Cache `sori-v197`, caches média conservés. Tests purs et suite Chromium stats
étendus : découverte A2 avant B1, graphique global avec B1 stable, filtres,
100 % abordé sans 100 % maîtrisé, suspensions, et comparaison des paires à la
fonction d'introduction réelle. Données de test exclusivement synthétiques.
Validation locale : 260 tests Node, syntaxe de tous les scripts, suites Chromium
progression et sauvegarde réussies ; six thèmes, largeurs 320/412 px, réponse et
annulation, conservation des états, module absent et rechargement hors connexion.
Captures relues. Projection de 14 000 cartes en paires : 16–29 ms sur cet
environnement pour des quotas 1/3/10 (mesure indicative, pas un budget téléphone).

**v196 — statistiques du programme cohérentes.**
Le module `progress.js` sépare trois mesures : part des cartes maîtrisées par
catégorie CECR (toujours sur 100 %), variation quotidienne sur les **14 derniers
jours**, et projection cumulée pour **terminer** chaque catégorie au repère
de 80 %. « Niveau actuel » et « prochain palier » disparaissent : le suivi des
cartes ne certifie pas un niveau de langue. Les projections longues sont arrondies
en mois et leurs hypothèses sont accessibles dans l'écran.

`ST.lvlhist[jour]` garde son schéma, mais le relevé du jour est actualisé à chaque
retour aux stats, y compris après annulation. Les pourcentages et le rythme
utilisent ainsi les mêmes acquis. Aucun relevé passé n'est réécrit. La vitesse
est le gain net sur les sept derniers jours (repli sur 21 jours uniquement si
la période observée est trop courte, minimum trois jours). Une stagnation ou
une baisse ne réutilise plus une ancienne vitesse positive. Les variations
négatives sont visibles ; un jour sans relevé ne reçoit pas le gain de plusieurs
jours. Les cartes mises de côté restent dans les totaux historiques, avec un
libellé explicite ; celles non maîtrisées ne réduisent plus artificiellement
le plancher d'introduction. Aucun délai annoncé si les introductions sont en
pause alors qu'il reste des cartes à introduire, ou si les suspensions rendent
le seuil inaccessible.

Pas de changement du moteur FSRS, des notes, des dates de révision, du contenu,
des réglages ni des identifiants. Cache `sori-v196`, caches média préservés.
Validation : 254 tests Node ; suite Chromium dédiée `tools/progress_smoke.cjs`
(six thèmes, 320/412 px, actualisation après réponse/annulation, rechargement,
module absent et hors-ligne), suites sauvegarde et réparations UI. Les tests
utilisent exclusivement des données synthétiques. La suite stats est en CI.

**v195 — phrases, distinctions lexicales et diagnostics des sauvegardes.**
Le correcteur hors ligne accepte davantage de formulations relues : verbes
décomposés et en cours d’action, trajets avec 걸어가다, ordres de compléments,
simultanéité et modifieurs. La réponse reste immédiate quand une formulation
sort du corpus. Le journal de production distingue passage volontaire,
formulation non reconnue, révélation et validation, sans conserver la saisie.
Une tentative sans note laisse une pause de deux jours, sans modifier la maîtrise.
Les anciennes observations ne sont pas reclassées. Voir [PRODUCTION.md](PRODUCTION.md).

Les cartes et le dictionnaire distinguent 배달 / 택배 / 소포 / 배송 avec des
libellés contextualisés et quatre notes comparatives ; les exemples, gloses et
audios existants sont conservés (recette R2). Aucun id ni état FSRS modifié.

Le cloud conserve l’étape et le statut HTTP : authentification, permissions,
limitation de requêtes, conflit de version, refus de contenu, service indisponible,
réseau, réponse illisible ou délai de 20 secondes par requête. Une lecture de SHA
échouée bloque l’écriture correspondante. Deux déclenchements simultanés partagent
la même opération. Si seule la copie récente est écrite, le bouton indique une
sauvegarde partielle ; les marqueurs de réussite attendent toujours les deux PUT.
Le journal couvre également les échecs manuels, sans corps de réponse ni secret.
Garde anti-écrasement, SHA contrôlée, confirmation de restauration et formats
v1/v2 conservés. Cache `sori-v195`, caches média préservés.
Validation : 241 tests Node, 5 tests Python, 161 cas FSRS, syntaxe et manifeste
des 2 768 images vérifiés ; cinq suites Chromium réussies, zéro erreur JavaScript.
Les tests couvrent aussi les variantes hors connexion, les motifs persistés,
les quatre notes dans les fiches et le dictionnaire, les erreurs cloud affichées,
un échec partiel suivi d’une reprise et la garde anti-écrasement. Les réponses
cloud sont simulées, sans accès aux sauvegardes personnelles. Captures relues.

**v194 — 200 illustrations supplémentaires.** 97 B1 et 103 B2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 2 768 images (388 questions, 2 380 aides),
100 351 360 octets ; lot de 8 467 574 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/vie-quotidienne-2026-11-01.json` et [IMAGES.md](IMAGES.md).
201 appels de génération pour 200 images retenues. `주저앉다` a été refait pour représenter une personne affaissée au sol ; reçu du rendu rejeté conservé.
Cache `sori-v194`, caches média et progression conservés.
Validation : 233 tests Node, 5 tests Python, 161 cas FSRS et cinq suites Chromium réussis.
Les suites interface et images ont été exécutées séparément. Les 2 768 images sont
téléchargées et le rechargement depuis le cache après changement de version réussit
avec le serveur local coupé ; zéro erreur JavaScript. Le test images vérifie aussi
qu’une nouvelle requête réseau échoue réellement avant ces rechargements.

**v193 — 200 illustrations supplémentaires.** 112 B1 et 88 B2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 2 568 images (388 questions, 2 180 aides),
91 883 786 octets ; lot de 8 469 940 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/gestes-et-activites-2026-10-31.json` et [IMAGES.md](IMAGES.md).
201 appels de génération pour 200 images retenues. Un premier rendu remplacé après revue ; reçu de rejet conservé. Incidents techniques et leur résolution conservés dans le lot.
Cache `sori-v193`, caches média et progression conservés.
Validation : 232 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ; suites Chromium sauvegarde, production, téléchargements, interface et images réussies. Les suites interface et images ont été exécutées séparément. Catalogue complet de 2 568 images testé hors connexion et après mise à jour du cache, aucune erreur JavaScript.

**v192 — 200 illustrations supplémentaires.** 113 B1 et 87 B2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 2 368 images (388 questions, 1 980 aides),
83 413 846 octets ; lot de 8 475 444 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/vie-pratique-2026-10-31.json` et [IMAGES.md](IMAGES.md).
203 appels de génération pour 200 images retenues. Le premier rendu du bowling a été remplacé après revue ; son reçu de rejet est conservé. Deux appels sans image exploitable ont été repris après vérification des fichiers ; un incident d’import a été récupéré sans régénération.
Cache `sori-v192`, caches média et progression conservés.
Validation : 231 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 2 368 images hors ligne et la mise à jour du cache, zéro erreur JS.
Les suites UI et images ont été exécutées séparément après les trois autres suites navigateur.

**v191 — 200 illustrations supplémentaires.** 109 B1 et 91 B2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 2 168 images (388 questions, 1 780 aides),
74 938 402 octets ; lot de 8 123 990 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/gestes-et-lieux-2026-10-27.json` et [IMAGES.md](IMAGES.md).
203 appels de génération pour 200 images retenues ; 2 premiers rendus remplacés après revue, avec reçus de rejet conservés. Le refus du fournisseur pour 관람객 est conservé sans relance ; 뚫다 complète le lot.
Cache `sori-v191`, caches média et progression conservés.
Validation : 230 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 2 168 images hors ligne, zéro erreur JS.
Les suites UI et images ont été exécutées séparément après les trois autres suites navigateur.

**v190 — 200 illustrations supplémentaires.** 146 B1 et 54 B2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 1 968 images (388 questions, 1 580 aides),
66 814 412 octets ; lot de 8 278 286 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/vie-active-2026-10-26.json` et [IMAGES.md](IMAGES.md).
Trois premiers essais ont été remplacés après revue (deux écarts de palette et une main surnuméraire) ;
les reçus de rejet conservent leurs recettes et motifs. 203 générations pour 200 images retenues.
Cache `sori-v190`, caches média et progression conservés.
Validation : 229 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 1 968 images hors ligne, zéro erreur JS.
Le test de mise à jour attend le worker actif et le cache applicatif prêt avant de couper le réseau.

**v189 — 200 illustrations supplémentaires.** 83 A1 et 117 A2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 1 768 images (388 questions, 1 380 aides),
58 536 126 octets ; lot de 7 803 282 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/quotidien-2026-10-26.json` et [IMAGES.md](IMAGES.md).
Le premier essai de 영화배우 a été remplacé après revue ; le reçu de rejet conserve sa recette et son motif.
Cache `sori-v189`, caches média et progression conservés.
Validation : 228 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 1 768 images hors ligne, zéro erreur JS.
La suite UI a été exécutée seule après les quatre autres suites navigateur.

**v188 — 200 illustrations supplémentaires.** 70 A1 et 130 A2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 1 568 images (388 questions, 1 180 aides),
50 732 844 octets ; lot de 7 732 204 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/situations-2026-10-26.json` et [IMAGES.md](IMAGES.md).
Le refus du fournisseur pour 다치다 est consigné sans relance ; 충분하다 complète les 200 images.
Cache `sori-v188`, caches média et progression conservés.
Validation : 227 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 1 568 images hors ligne, zéro erreur JS.
La suite UI passe seule après un dépassement chronométrique sous charge parallèle (6,95 ms pour 5 ms).

**v187 — 100 illustrations supplémentaires.** 15 A1 et 85 A2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 1 368 images (388 questions, 980 aides),
43 000 640 octets ; lot de 3 754 348 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Embouteillage et présentation régénérés
après revue ; les deux rejets sont conservés. Les anciennes recettes restent inchangées.
Reprise : `tools/images/batches/actions-2026-10-26-02.json` et [IMAGES.md](IMAGES.md).
Cache `sori-v187`, caches média et progression conservés.
Validation : 226 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 1 368 images hors ligne, zéro erreur JS.

**v186 — 100 illustrations supplémentaires.** 56 A1 et 44 A2,
profil au pinceau `pinceau-scenes-v1`, scènes utilisées après réponse et dans
le dictionnaire. Catalogue de 1 268 images (388 questions, 880 aides),
39 246 292 octets ; lot de 3 738 994 octets. Chaque sens a son fichier
distinct, contrôlé à 512, 160 et 96 px. Les anciennes recettes restent inchangées.
Reprise autonome : `tools/images/batches/actions-2026-10-26.json` et [IMAGES.md](IMAGES.md).
Cache `sori-v186`, caches média et progression conservés.
Validation : 225 tests Node, 5 tests Python, syntaxe et manifeste vérifiés ;
cinq suites Chromium réussies, dont les 1 268 images hors ligne, zéro erreur JS.

**v185 — 100 nouvelles illustrations A1/A2.** Actions, émotions, contrastes et
positions, au pinceau blanc/gris sur noir, avec une image distincte par sens.
Toutes sont des aides après réponse : aucun changement de notation ni de
progression. Catalogue de 1 168 images (388 questions, 780 aides), pour 35 507 298
octets ; nouveau lot de 2 697 430 octets, revu à 512, 160 et 96 px.
Recettes et décisions dans `tools/images/batches/actions-2026-10-25.json` ;
reprise détaillée dans [IMAGES.md](IMAGES.md). Le plafond global de téléchargement
(1 280 fichiers / 80 Mio) est supprimé ; WebP de 64 Kio maximum, pause sur quota
réel, reprise et caches média conservés. Le refus du fournisseur pour 재채기하다
est consigné sans relance ; 식사하다 complète les 100 illustrations.
Validation : 224 tests Node, 5 tests Python, syntaxe JS, manifeste et cinq suites
Chromium réussis ; les 1 168 images sont téléchargées, les caches survivent au
changement de worker et la révision fonctionne hors ligne. Zéro erreur JavaScript.
Le test d’images utilise le fuseau de Séoul dans tous ses contextes, comme sa
fixture, pour ne pas exclure les cartes dues quand UTC est encore la veille.

**v184 — écoute visible dans le dictionnaire.** Le bouton d’écoute est dans
l’en-tête du résultat, à côté du coréen, avec le libellé « Écouter » et une cible
tactile d’au moins 44 px. Il ne descend plus au milieu de la fiche lorsque les
exemples ou l’image se déplient. Un tap lit le mot sans ouvrir ni fermer les
détails. Contrôle dans `design/search-test.html` et la vraie PWA : six thèmes,
écrans de 320 et 412 px, mot illustré, mot sans image, phrase longue et lecture
réelle du MP3. Le réglage de sourdine et la progression restent inchangés.

**v183 — contexte après une réponse écrite.** La saisie hangul appelle désormais
`onReveal` lorsque la correction apparaît (exacte, écart à confirmer ou secours
sans clavier). `app.js` y branche le même `showTrivia` que les autres révisions :
phrase d’exemple, traduction, note, conjugaison, audio et gloses selon les réglages.
Le bloc reste absent pendant la question et la composition IME ; sur erreur ou
révélation manuelle, il apparaît avant le choix de notation. Les notes, le bouton
Continuer et les données sauvegardées gardent leur fonctionnement. Cas vérifiés
dans la page `design/typing-test.html` et dans la vraie PWA (`ui_repairs_smoke.cjs`),
y compris une carte verso, la faute de frappe et la traduction d’un mot au toucher.

**v182 — fin de la préparation du voyage.** Suppression du réglage « Prioriser
le kit voyage », des bannières `seoul-2026` / `post-voyage`, du compte à rebours
de secours, de l’ancien écran Voyage/drill dormant et du filtre kit du lecteur.
Les deux chemins d’introduction (file du jour et « apprendre plus ») passent
désormais `false` à l’ancienne priorité kit : ordre par niveau, mot/phrase puis id.
`ST.set.kitFirst`, les métadonnées du seed, les ids, les mots et les progressions
existants sont conservés pour compatibilité ; l’ancien réglage n’a plus d’effet.
Les ids d’événement retirés restent réservés, les clés `ST.evDismiss` intactes.
Le dictionnaire, les scènes et la conversation restent disponibles dans leurs
écrans actuels. Contrôle navigateur avec un ancien réglage `kitFirst:true`, sur
la file du jour et les nouvelles cartes à la demande ; pages de tests événements
et lecteur maintenues avec des exemples synthétiques, indépendants de la campagne.

**v181 — téléchargement des images et de l’audio réparable.** `docs/offline.js`
partage la file de téléchargement (2 requêtes, jusqu’à 3 tentatives par fichier),
la validation et la reprise des caches `sori-image-store` / `sori-audio-store`.
Une réponse déjà en cache mais invalide est remplacée dans la même passe ; un
fichier n’est compté enregistré qu’après l’écriture réussie. Une coupure réseau
ou un quota atteint suspend la file, sans marquer le reste du catalogue absent.
Les Réglages distinguent réseau, HTTP, fichier illisible et stockage ; pause,
reprise et état du téléchargement survivent à la fermeture des Réglages.
Un rechargement reprend à partir des fichiers présents. Le worker laisse les
requêtes média `X-Sori-Download: 1` au téléchargeur, qui valide puis écrit une
seule fois. La stratégie réseau d’abord de l’app reste identique, les deux caches
média restent préservés à l’activation. Aucun changement d’ids, de notes ou de
progression. Une seule synthèse d’erreurs bornée est ajoutée au journal existant.
Validation : `tests/offline.test.mjs` et `tools/offline_smoke.cjs` (Chromium,
vrais MP3/WebP, pannes mixtes, cache corrompu, quota, pause et lecture hors ligne).
Le test complet se lance avec `SORI_FULL_MEDIA=1 node tools/offline_smoke.cjs`.
Vérifié pour cette release : 223 tests Node, syntaxe JS, manifeste des 1 068
images, cinq suites Chromium ; téléchargement complet des 1 068 WebP et
15 468 MP3, reprise sans requête supplémentaire, rechargement hors ligne,
décodage d’image et lecture audio. Aucune erreur JavaScript ni modification
de progression dans ces tests synthétiques. Le symptôme précis du téléphone
ne peut pas être attribué rétroactivement : l’ancienne boucle avalait les erreurs.

**v174 — 603 images générées et rappel visuel : [IMAGES.md](IMAGES.md).** Ajout de
200 illustrations supplémentaires (11 A1, 21 A2, 168 B1), dont 114 questions et 86 aides,
pour 4,63 Mo ; bibliothèque complète de 17,52 Mo.
Sélection, prompts et revues dans `tools/images/`, planche de contrôle relançable
avec `node tools/images/review.mjs objects-2026-10-18`. Ce document
décrit la pipeline Git complète, le style approuvé, l'inventaire, les prompts,
la génération manuelle bornée, les validations et la publication. Le kind
`image` utilise les notes du rappel libre ; un oubli vaut Encore. Les images
sont optionnelles : absence/échec de chargement → exercice textuel, sans note.
Le cache `sori-image-store` doit être préservé à l'activation du worker, comme
`sori-audio-store`. Ne jamais embarquer les images dans l'état ou les exports.

1. [Vue d'ensemble](#1-vue-densemble)
2. [Architecture détaillée](#2-architecture-détaillée)
3. [Contrats de données](#3-contrats-de-données)
4. [L'échelle de maîtrise et la planification](#4-léchelle-de-maîtrise-et-la-planification)
5. [Recettes pas-à-pas (R1-R18)](#5-recettes-pas-à-pas)
6. [Pièges connus (vécus) (P1-P12)](#6-pièges-connus-vécus)
7. [Checklist de non-régression avant tout push](#7-checklist-de-non-régression-avant-tout-push)
8. [Glossaire](#8-glossaire)
9. [Profil grammatical & histoire générée](#9-profil-grammatical--histoire-générée-fondation--pas-encore-branchée-à-lui)

---

## 1. Vue d'ensemble

- **Quoi** : Sori, PWA de révision de coréen FR⇄KR — QCM progressifs, rappel, saisie hangul,
  entraîneur de nombres à l'oreille, écoute (active et passive), kit voyage, dictionnaire
  personnel, simulations dialoguées, bilan de niveau (3 profils + chrono), quêtes/badges/XP,
  événements, 4 thèmes graphiques, mode avion, sauvegarde + restauration cloud, rapports de
  problème 🐞.
- **Pour qui** : un seul utilisateur (mehdi.nafati@hotmail.fr), niveau A2→B1, sur Android,
  30-60 min/jour. Départ en Corée le 2026-10-01 : le contenu et le rythme sont calés sur ce voyage.
- **Où** : prod = https://mnafati-cloud.github.io/sori/ — GitHub Pages sert `docs/` de la
  branche `main` du repo public `mnafati-cloud/sori`. Sauvegardes : repo **privé**
  `mnafati-cloud/sori-data`.
- **Avec quoi** : vanilla JS, zéro dépendance runtime, zéro bundler, zéro backend. Outillage :
  Python 3.12 (scripts `tools/`), Node 20 (`node --test`, `node --check`), Git Bash et
  PowerShell 5.1 sous Windows 11.
- **Volumes actuels** : 7997 items dans le seed, 7471 phrases d'exemple glosées (`gl`),
  **7997 MP3 de mots + 7471 MP3 de phrases (`-ex.mp3`), ~254 Mo**, **140 tests Node**, `CACHE` = `sori-v124`.
  ⚠️ **L'audio (~254 Mo, ~15500 fichiers) devient lourd** : à sortir du repo Pages (CDN/host séparé) — l'artefact Actions et le mode avion grossissent.
- **v165 (maintenance du budget cloud, 2026-10-05)** : le transport cloud est compacté sans
  suppression (`docs/backup.js`, détails §3.5). L'export réel du 5 octobre passe de **672 194 à
  427 113 octets UTF-8 (−36,46 %)**, avec les **2 053 cartes et 8 000 entrées** intégralement
  identiques après round-trip JS et Python. `rlog`, `errors`, `reports`, champs inconnus et
  snapshots quotidiens conservés ; `state.v`, localStorage et export manuel restent en v1.
  La garde anti-écrasement compare les tailles DÉCODÉES (migration admise), puis écrit avec la
  SHA contrôlée (conflit concurrent ⇒ refus). Le fit FSRS relit v1/v2 avec les mêmes séquences.
  **177 tests Node**, dont 14 nouveaux tests codec/migration/cloud/fit, et 161 cas selftest FSRS.
  CACHE `sori-v165`. La garde des 700 Ko reste active pour surveiller la croissance des autres champs.
- **v124 (la saison 1 est livrée : 10 chapitres écrits, vérifiés, calibrés)** : « 일곱 시의 카페 »
  — le café Miso, le départ d'Eunji pour la France, et ce que le patron cachait. 181 phrases,
  17 à 21 par chapitre. **Chaque chapitre cible une des 9 structures que l'apprenant est en train
  d'acquérir** (ch.2 못, ch.3 -고, ch.4 (으)ㄹ 때, ch.5 modifieur 는, ch.6 (으)러 가다, ch.7 modifieur
  ㄴ/은, ch.8 겠, ch.9 (으)면서, ch.10 잖아요) : l'histoire monte l'escalier de ses capacités réelles.
  Vérifié par `story_build.mjs`, qui refuse de livrer : chaque lemme dans les 1144 mots maîtrisés,
  chaque structure dans l'acquis + la cible, forme du chapitre, ET la cible réellement exercée
  (2 emplois minimum — elle l'est 2 à 5 fois selon les chapitres). Zéro mot nouveau au final.
  `docs/story-data.js` = 95 Ko, servi statiquement et mis en cache par le SW (n'entre pas dans
  l'export cloud). CACHE `sori-v124`.
- **v123 (l'Histoire devient un CORPUS ÉCRIT — la génération sur l'appareil est retirée)** :
  décision de l'utilisateur, et elle rétablit sa propre doctrine (« LLM = compilation only »,
  cf. la méthode narrative). Générer un chapitre en direct coûtait 5 minutes d'attente, un appel
  payant par lecture, une clé, du réseau — et surtout **c'est de là que venait la majorité des
  défauts** : contenu non vérifié affiché à l'apprenant, XSS possible, double génération, plafond
  déclaratif. Les 250 lignes de génération (`callModel`, `generate`, `buildSystem`, `pickTargets`,
  `thread`, `nextNo`, `trimStore`, le magasin `sori-story-ch`, `ST.story`) sont **supprimées**.
  `story.js` est désormais un LECTEUR : il affiche `docs/story-data.js`, corpus écrit à la main et
  vérifié au build. Ce qui reste vivant est la SÉLECTION — `pure.availability` ouvre un chapitre
  quand sa structure cible est au moins « en cours » dans le profil, et la lecture reste
  séquentielle. Corpus vide ⇒ la carte Histoire **n'apparaît pas** (pas de porte vers un écran vide).
  Corrigés au passage, defauts de la revue restés en plan : la **forme du chapitre** n'était jamais
  contrôlée (le premier essai faisait 43 phrases pour 14 demandées — `minSentences`/`maxSentences`),
  les **107 entrées multi-mots du deck** (« 손을 씻다 ») étaient inlintables (normalisation commune
  `pure.normLemma` + `formMatchesLemma` qui teste chaque élément), la traduction française manquante
  passait, et les tests injectaient un faux taggeur (désormais un test d'intégration avec le vrai
  `grammar.js`). CACHE `sori-v123`.
- **v122 (le numéro affiché correspond TOUJOURS à ce qui est lisible)** : la v121 ne corrigeait
  que les suppressions futures — l'utilisateur avait supprimé son chapitre SOUS la v120, donc son
  `ST.story.lastN` valait encore 1 et l'app lui proposait toujours « le chapitre 2 ». Plutôt que
  d'ajouter une migration, **le filet est retiré** : `pure.thread(list)` ne lit plus que la liste
  des chapitres. Liste vide = chapitre 1, fil vide, quoi qu'il traîne dans l'état. On perd le cas
  « restauration cloud qui continue l'histoire » — assumé : les chapitres ne partant pas dans la
  sauvegarde, il n'y avait de toute façon rien à relire. LEÇON : un filet qui ne peut pas
  distinguer deux causes (suppression volontaire vs restauration) traite mal la plus fréquente.
  Vérifié dans le navigateur AVEC un `lastN` pollué. CACHE `sori-v122`.
- **v121 (supprimer un chapitre rembobine le fil)** : retour user immédiat — il supprime son
  unique chapitre et l'app propose quand même « le chapitre 2 », en continuant une histoire
  effacée. CAUSE : `ST.story.lastN` avait été ajouté comme filet pour qu'une restauration cloud
  (fil présent, chapitres absents) ne reparte pas à 1 — mais ce filet se déclenchait aussi sur une
  suppression volontaire, cas bien plus fréquent. FIX : la **liste fait foi** quand elle existe
  (`pure.thread`) et la suppression **recale** le fil sur ce qui reste (`pure.rewind` : supprimer le
  dernier rembobine, supprimer un chapitre du milieu ne change rien). Le filet cloud ne joue plus
  que quand la liste est réellement vide ET le fil non rembobiné. Vérifié dans le navigateur sur le
  scénario exact. CACHE `sori-v121`.
- **v120 (Histoire : le feuilleton généré, calibré sur l'état réel)** : nouvel écran depuis
  l'onglet Exercices. Chaque chapitre n'emploie que les mots maîtrisés (stage>=4) et les
  structures grammaticales ACQUISES — profil dérivé des cartes-phrases via FSRS (§9) — plus 1-2
  structures « en cours » dosées et au plus 3 mots nouveaux déclarés. Lecture : tap sur un mot =
  pont forme→lemme, « traduction », « écouter » (TTS ko-KR). Le LINT client contrôle les deux
  plafonds et renvoie les phrases fautives en réparation (2 tours). Vérifié bout en bout dans le
  navigateur : chapitre réel généré, 14 phrases, zéro violation résiduelle. Mesuré : ~5 min par
  chapitre (délai porté à 10 min, attente annoncée). Chapitres stockés HORS de ST (clé
  `sori-story-ch`) — le fil (résumé, cibles) reste dans `ST.story`. CACHE `sori-v120`.
- **v114 (les paliers compactent la MISE EN PAGE, pas l'écriture + bug de mesure)** : retour
  user véhément (« mais le texte est trop petit !! ») — les paliers v113 réduisaient la POLICE
  et les cartes réelles y tombaient presque toujours. Refonte : fit1 = notes en GRILLE 2×2
  (écriture quasi intacte 1.45rem), fit2 = notes en LIGNE de 4, fit3 seul réduit vraiment.
  Racine 17→18px, tous les corps de base relevés (+ trivia .tkr 1.3rem). **BUG de mesure
  trouvé : `scrollHeight` inclut le débordement des boîtes TRANSFORMÉES — au keyframe 0% la
  presse (scale 1.55) gonflait la mesure de ~230px → paliers surcotés (fit3 au lieu de fit1).**
  Fix : mesurer en layout pur (`offsetTop+offsetHeight`, transform-indépendant ; #screen
  position:relative comme repère). Vérifié : pire cas (rappel + trivia riche + 4 notes) = fit1,
  tout lisible en grand, zéro défilement. CACHE `sori-v114`.
- **v113 (Takbon — UNE page, toujours : contrôleur de densité)** : retour user « tout doit tenir
  sur une page à tout moment » + « texte toujours trop petit » — réconciliés en rendant la taille
  ADAPTATIVE : par défaut le texte est GRAND (big-kr 4.3rem, notes 1.8rem) ; `takbonFit()` (app.js)
  mesure `#screen.scrollHeight` vs `clientHeight` et pose des paliers CUMULATIFS `tk-fit1→3`
  (themes.css) jusqu'à ce que la carte tienne — re-mesuré à chaque mutation (MutationObserver
  childList — les changements de classe ne re-déclenchent pas), au resize (clavier) et à
  `document.fonts.ready`. Les transforms des animations ne changent pas la hauteur de layout
  (mesure sûre pendant la presse). fit3 = dernier recours (conjugaisons masquées). Vérifié :
  flux réel QCM+trivia+Continuer tient PLEINE taille ; pire cas (rappel + trivia riche) tient
  à fit3 pile. CACHE `sori-v113`.
- **v112 (re-frappe WebAPK forcée + 2e passe de tailles)** : l'icône v73 puis v110 n'est JAMAIS
  arrivée sur le téléphone — remplacer les octets d'un PNG à URL constante ne re-déclenche pas la
  re-frappe du WebAPK. Déclencheur fiable = CHANGER l'URL dans manifest.json → icônes renommées
  **icon-192-v2.png / icon-512-v2.png** (manifest + index.html + sw.js + make_icons.py ; les
  anciens fichiers restent pour les manifests en cache) + manifest background/theme_color → #000000
  (splash noire Takbon). RÈGLE : toute évolution d'icône = incrémenter le suffixe partout.
  Et nouvelle passe de tailles Takbon (« toujours trop petit, surtout en révision ») : dim 1.15,
  note 1.1, trivia 1.05, intervalles 1.05, pills .95, boutons 1.1, feedback 1.15, conv 1.15.
  CACHE `sori-v112`.
- **v111 (légendes lisibles — fin des font-size INLINE)** : les légendes de graphes/notes
  (« Chaque barre = % du chemin… », version, lvlpct…) portaient leur taille EN INLINE dans
  app.js — aucune surcharge de thème possible (retour user : « je le vois à peine » en Caveat).
  12 sites migrés vers les classes **`.note`** (.82rem, style.css) et **`.note-xs`** (.72rem) —
  tailles identiques dans les autres thèmes (.78/.8/.82 normalisés à .82) ; Takbon les relève
  (1.02rem / .85rem) + étiquettes des barres de graphe .8rem. RÈGLE : plus jamais de
  `font-size` inline dans le markup app.js — toujours une classe. CACHE `sori-v111`.
- **v110 (respiration + icône Takbon + badges « i » retirés)** : plus d'air (gap #screen 24px,
  statgrid 18px vertical, paddings relevés) ; badges « i » des tuiles masqués en Takbon (gênants,
  retour user — les popins restent au tap) ; **icônes PWA régénérées au style Takbon**
  (make_icons.py : fond noir pur, 소리 blanc à halo flouté, sceau vermillon — ⚠️ l'icône WebAPK
  installée se met à jour avec un délai système Android). CACHE `sori-v110`.
- **v108 (échelle du manuscrit + ETA « figée à 19 j » CORRIGÉE)** : (1) Caveat paraissait petite
  (petite hauteur d'x) → racine du thème à **17px** (+6 % partout via rem) + relèvements ciblés
  (dims 1.05, réglages 1.12, options 1.4, notes 1.7, onglets 1.2, bulles conv 1.08) ; correction
  d'un oubli v107 (les options QCM référençaient encore l'Alegreya dormante). (2) Le graphe
  « Temps pour valider chaque niveau » affichait ~19 j IMMOBILE (retour user, VÉRIFIÉ en rejouant
  sa sauvegarde : 18-21 j sur 8 jours) — deux causes : fenêtre de vitesse 21 j dominée par la vague
  de rattrapage de début juillet (le rythme décroît au même taux que le restant → ratio quasi
  constant) ET aucun plancher d'introduction (611 cartes A2 pas encore vues à 10/j = 62 j
  incompressibles, le « 19 j » était impossible). Fix : **fenêtre 7 j (repli 21) + plancher
  d'intro** `max(restant÷rythme, à-introduire÷newPerDay)` — l'ETA honnête « finir A2 ≈ 62 j »
  bougera d'~1/j. Sous-titre : rythme 7 j + nouvelles/j affichés. CACHE `sori-v108`.
- **v107 (Takbon — le manuscrit PARTOUT + icônes apaisées)** : retours user (« des icônes qui
  détonnent » + « appliquer la police manuscrite partout ») — Caveat devient la voix latine de
  TOUT le thème (`--hand` sur body + form controls en inherit ; big-fr 2.3rem, boutons, réglages,
  dims relevés en taille pour la lisibilité ; le hangul reste en myeongjo, repli Malgun pour le
  coréen des textes courants) ; onglets en TEXTE manuscrit sans icônes SVG ; icônes restantes
  (topbar, haut-parleurs) affinées en traits de crayon (stroke 1.2-1.3, opacité .75).
  **Alegreya DORMANTE** (`--fr-display` plus consommée ; @font-face sans usage = pas de
  téléchargement ; fichier + make_font_fr.py gardés pour revert). CACHE `sori-v107`.
- **v106 (Takbon — compteur manuscrit + retrait « Je le sais »)** : en révision, la barre de
  progression disparaît (Takbon seulement, `.rev-top .progressbar{display:none}`) — remplacée par
  le compteur en grand (`.rev-count`, 1.8rem) ; TOUS les nombres du thème passent en **Caveat 700**
  manuscrit (`tools/make_font_num.py` → woff2 50 Ko, `--num-display`, chargée à l'usage) : compteur,
  intervalles sous les notes, stats (2.4rem), #daycount, pastille CTA, J-x événement, lvlpct.
  Bouton « Je le sais » RETIRÉ pour tous les thèmes (0 utilisation en 15 j de données — `markKnown`
  reste défini, dormant). CACHE `sori-v106`.
- **v105 (Takbon — passe SPATIALE, retour user : « tu ne profites toujours pas de l'espace, les
  Encore/Difficile/Bien/Facile devraient être centrés à l'écran, de toute évidence »)** :
  composition d'affiche — `#screen > .card.center` prend TOUTE la hauteur restante (`flex:1`) et
  centre son contenu verticalement (question/mot/creux/notes flottent dans le noir au lieu de
  s'entasser en haut ; la carte grandit avec le contenu, pas de rognage) ; notes en étiquettes
  CENTRÉES (Alegreya 1.6rem, intervalle dessous), plus d'air (gaps 4/10px, marges 26/18px).
  CACHE `sori-v105`.
- **v104 (Takbon RETRAVAILLÉ — retours user : « des barres partout, pas le côté brillant/pulsant,
  police française sans charme, l'espace inexploité »)** : refonte du bloc `.theme-takbon` —
  (1) **zéro filet** : plus de border sur QCM, notes, stats, listes, trivia, pills, tabs — l'espace
  sépare ; (2) **halo double couche qui PULSE** (`takbon-breathe` 3,6 s sur hero/big-kr/réponse
  révélée, `--tk-glow`/`--tk-glow2`, reduced-motion ok) ; (3) **Alegreya Bold** pour le français
  d'affiche (`tools/make_font_fr.py` : variable épinglée wght 700 + sous-ensemble latin FR → woff2
  29 Ko, `--fr-display`, chargée à l'usage seulement, précachée sw.js) sur big-fr/options/notes/
  boutons ; (4) **notes en COLONNE en grand** (étiquette Alegreya 1.5rem à gauche, intervalle à
  droite, presse en cascade). CACHE `sori-v104`.
- **v103 (Thème « Takbon » — noir estampage, maquette artifact 9e8c1c77)** : 6ᵉ thème `takbon`
  (entrée themes.js + bloc `.theme-takbon` dans themes.css) : noir pur OLED, blanc épais à halo,
  vermillon du sceau seul accent (le céladon devient blanc dans ce thème), PLEINE LARGEUR
  (`#screen` sans marges latérales, cartes dé-boîtées, filets bord à bord, CTA en bande, retrait
  14px pour les textes alignés à gauche) et apparitions « pressées » (`takbon-press`, mêmes courbes
  que le tampon v73 ; `.conv-chat` exclue car sa hauteur est mesurée à l'append). Le thème change
  aussi le DÉCLENCHEUR de révélation en rappel : des creux à toucher (`ENGINE.slotPlan(kr)` pur et
  testé — un creux par syllabe jusqu'à 4, sinon creux large ; en rec4 les tuiles d'indice deviennent
  le déclencheur) au lieu du bouton Montrer — kind/plafonds/notation strictement inchangés. Revue
  adversariale (3 lentilles, 8 défauts confirmés corrigés AVANT push) : re-render de l'écran au
  changement de thème (sinon creux orphelins sans style), `isTakbon()` lit la classe posée sur
  `<html>` (pas localStorage), chatSizer faussé par l'animation, `:has()` séparé de son fallback
  `.g4row` (une liste avec :has s'invalide en bloc), tampon 끝 à une seule animation (son recalé),
  en-tête de scène `.sc-head` (petit-fils hors rattrapage), plafond 4 syllabes (5 creux = 350px,
  déborde les ~332px utiles Android). CACHE `sori-v103`.
- **v96 (Conversation : PASSE DE DESIGN — maquette validée, artifact 0d9f77c0)** : l'user a constaté
  que l'app ne ressemblait pas à la maquette (jamais implémentée, en attente de son verdict) et l'a
  validée (« j'aimais bien les maquettes »). Livré fidèle aux 4 panneaux : **accueil** = en-tête 대화
  + « Conversations » + ✕ ; sections hairline NOUVELLE/REPRENDRE ; **tuiles hangul visibles d'entrée**
  (3 colonnes, 자유 Libre en pointillés céladon + 8 scénarios, langage des modes de Nombres — fin du
  bouton « Nouvelle conversation » à déplier) ; liste en registre avec **ancre hangul** (— pour une
  libre), titre FR, **date courte** (`frDate` : « 18 juil. », testée) ; **discussion** = ‹ retour +
  ancre hangul + libellé, bulles (assistant : fond léger + myeongjo 1.08rem + **haut-parleur visible**
  `SVG_SPK` — la ré-écoute n'est plus à deviner ; user : teinte sceau à droite), **barre réordonnée
  saisie · envoi rond 44 · MICRO ROND 52 vermillon à droite** (pouce, bouton principal) ; état
  d'écoute = pastille + « En écoute » (`showListen`, `.conv-state`). **Textes-instructions retirés
  partout** (sa critique « comme si tu collais des bouts de notre conversation dans l'app ») :
  lanceur et accueil sans prose, Réglages → section « Conversation » réduite aux champs (fournisseur
  « Anthropic »/« OpenAI » nus, détails en infobulle), MSG_DENIED raccourci de moitié. 86 tests.
  Vérifié preview (15 points DOM + 2 captures écran conformes). CACHE `sori-v96`.
- **v93 (Conversation : STT Gemini + mot-à-mot asynchrone)** : réponse aux deux problèmes de fond du
  vocal (Web Speech intolérante à l'accent d'apprenant, aucune possibilité de contexte).
  ① **STT Gemini (si clé)** : le micro ENREGISTRE l'audio (MediaRecorder webm/opus, tap-démarre/
  tap-transcrit) puis transcription PROMPTÉE via `generativelanguage.googleapis.com` — le prompt
  contient le profil (« Français A2, accent, hésitations »), le VOCABULAIRE connu et les 4 derniers
  échanges → le modèle sait que 배워요 est probable et 미워요 non. Modèle = **alias `gemini-flash-latest`**
  (⚠️ les modèles datés se ferment aux nouveaux comptes : 2.5-flash→404, 2.0-flash→quota 0, constatés) ;
  clé en EN-TÊTE `x-goog-api-key`, jamais dans l'URL ; palier gratuit AI Studio (pas de carte).
  Testé EN RÉEL : audio edge-tts coréen → transcription exacte en 3,3 s via le code du module.
  `stopMic()` = arrêt-poubelle (envoi/voix/retour, audio jeté) ; `finishRecord()` = arrêt utile (2e tap
  → transcription). Repli Web Speech inchangé sans clé. Clé distribuée comme les autres :
  sori-data `config/conv-cfg.json` {ak, gk} + `fetchConvKeys`.
  ② **Mot-à-mot ASYNCHRONE (demande user)** : après chaque réponse du partenaire, un appel SÉPARÉ
  (même fournisseur que la conversation, système « glossateur », sortie JSON strict `[["mot","glose"]]`,
  `parseGloss` avec garde-fou → au moindre doute on n'affiche rien) ; ~0,06 centime/réponse ; résultat
  ATTACHÉ au message (`conv.h[i].gl`) → la reprise n'appelle rien ; affichage = dépliable « mot à mot »
  sous la bulle (registre v56). Réglages : « Clé Gemini (voix) » + toggle « Mot à mot sous les réponses »
  (cfg.gl, défaut ON). Textes du chemin repli sobrés au passage (« En écoute », fin des consignes).
  Pure += buildSttRequest/parseSttReply/glossPrompt/parseGloss (3 tests → 85). Vérifié preview
  (MediaRecorder stubbé : enregistre→transcrit→envoie→glose affichée et stockée). CACHE `sori-v93`.
- **v89 (Conversation IA : écran dédié, historique persistant, scénarios)** : demande user (« son propre
  écran, des conversations enregistrées en liste, supprimables, on en poursuit une ou on en crée une
  nouvelle, avec un scénario ou pas »). La carte inline de l'onglet Exercices devient un LANCEUR ;
  « Ouvrir » → **écran d'accueil** (`renderHome`) : bouton Nouvelle conversation (chips : Libre + 8
  scénarios de jeu de rôle A2 utiles au voyage — 식당 serveur, 카페, 택시, 호텔, 시장, 친구, 약국, 길),
  liste des conversations enregistrées (plus récente d'abord, titre + date + nb de messages, reprise au
  tap, suppression au ✕ avec confirm) ; **écran de discussion** (`renderChat`) : bulles rejouées depuis
  l'historique, retour ‹ Liste (coupe le micro). **Persistance : `ST.conv`** (champ racine ADDITIF, init
  loadState + applyImportedState → part dans la sauvegarde cloud, survit à une réinstallation) —
  `{id, t, d, u, sc, h:[{r:"u"|"a", c, hid?}]}` ; **caps budget cloud v65 : 12 conversations × 40
  messages stockés ≈ 30 Ko max** (CONV_MAX/CONV_MAX_MSGS, app.js). **Scénario → le modèle parle en
  PREMIER** (le serveur accueille) : amorce `hid:1` (l'API exige un tour user en tête ; `toApi` l'envoie,
  l'affichage la cache, le compteur de la liste l'exclut). Titre = libellé du scénario, ou 1re phrase
  (24 chars) en libre. `buildSystem(words, fragiles, scenarioSys)` insère le rôle avant le lexique.
  En cas d'erreur API sur un envoi : message retiré de l'historique ET rendu au champ (rien de perdu).
  Module : `renderCard` REMPLACÉ par `renderHome`/`renderChat` (consommateur unique = app.js, même
  commit) ; pure += SCENARIOS/scenarioById/toApi/BOOTSTRAP (5 tests ajoutés → 82). Vérifié preview
  (parcours complet stubbé : lanceur→accueil→scénario→amorce cachée+TTS→réponse persistée→liste→
  reprise→suppression→retour Exercices). CACHE `sori-v89`.
- **v83 (Conversation IA — parler coréen avec un LLM)** : demande user (« une conversation en coréen
  améliorerait mon coréen » ; STT et TTS gratuits, LLM peu coûteux, son niveau + ses mots en contexte).
  Chaîne complète SANS serveur : **micro → Web Speech API** (`SpeechRecognition` ko-KR, gratuite, le texte
  reconnu s'affiche dans le champ et l'utilisateur VALIDE avant l'envoi = retour sur sa prononciation ;
  repli saisie clavier si indisponible) → **LLM en appel direct navigateur** → **réponse lue par
  `ttsSpeak`** (voix ko-KR déjà en place, re-écoute au tap sur la bulle). Nouveau module contractuel
  `docs/conversation.js` (`SORI_CONVERSATION`, partie pure testée : `buildSystem`/`trimHistory`/
  `buildRequest`/`parseReply`, 7 tests `tests/conversation.test.mjs`). **Contexte du modèle** = prompt
  système STABLE (→ cache de prompt, ~centimes/conversation) : niveau A2, règles (hangul only pour le TTS,
  1-2 phrases courtes, question de relance, reformulation des erreurs, aide en FR sur demande),
  **vocabulaire = SES mots maîtrisés** (stage≥4, type word, hors sus) et **8 mots fragiles** (récupérabilité
  FSRS la plus basse) que le modèle glisse dans la conversation (vérifié en réel : il recycle bien 어느).
  **Deux fournisseurs, choix dans Réglages → Conversation** : Anthropic `claude-haiku-4-5` (défaut —
  SEUL à autoriser les appels navigateur, en-tête `anthropic-dangerous-direct-browser-access` +
  `cache_control` explicite) et OpenAI `gpt-5-mini` (`max_completion_tokens` + `reasoning_effort:minimal`
  — ⚠️ **api.openai.com N'ENVOIE PAS les en-têtes CORS, vérifié en preview : « Failed to fetch »** →
  option étiquetée « bloqué navigateur », chemin gardé pour un futur proxy ; le même code marche sous
  Node, testé en réel avec la vraie clé : 2 tours de conversation corrects, 1,6-3 s de latence).
  **Clés API : JAMAIS dans ST** (le state part dans la sauvegarde cloud !) — clé localStorage séparée
  `sori-conv-cfg` `{prov, ok, ak}` (helpers `convCfg`/`setConvCfg`, modèle sori-gh-token), champs
  password dans Réglages avec placeholder masqué. Le SW n'intercepte ni POST ni cross-origin (déjà le
  cas). 77 tests. CACHE `sori-v83`. **LEÇON : « tel fournisseur accepte les appels navigateur » se
  VÉRIFIE depuis la page (clé bidon → 401 lisible = CORS passé ; TypeError = bloqué) — ne jamais
  l'affirmer sur souvenir.**
- **v81 (FSRS Phase B — poids ajustés aux données réelles de l'utilisateur)** : le point de contrôle
  « mi-juillet » attendait assez de recul calendaire pour ajuster les 19 poids FSRS aux vraies données
  (au lieu des poids génériques). **Outillage mainteneur** (`tools/`) : `fsrs_ref_gen.js` (émet
  `fsrs_ref.json` = 161 valeurs de référence du modèle FSRS depuis engine.js) + `fsrs_fit.py` (rejeu du
  journal `ST.rlog` + optimiseur numpy). Le fitter a d'abord un **selftest** qui reproduit engine.js au
  bit près (écart 3.8e-16) — sinon il refuse d'ajuster. **Fit du 15/07** (4498 rév. / 1252 cartes, dont
  828 migrées d'Anki, / 10 jours) : le modèle générique SURESTIME (prédit R≈0.89 vs réel ≈0.78) → gain
  log-loss hors-échantillon **+8.0%**, calibration 0.797 vs 0.800. Effet = mots jeunes revus plus tôt
  (S0 Good 3.17j→0.60j, 1er intervalle 3j→1j). **Intégration** : `engine.js` expose `FSRS_W_PERSONAL`
  (à côté du générique `FSRS_W`, gardé pour rollback), `DEF_SET.fsrsPersonal:true` ; `app.js` `fsrsW()`
  choisit les poids actifs (repli `|| FSRS.W`) et les passe aux 3 sites de planification (applyAnswer,
  aperçu d'intervalle, markKnown) ; toggle Réglages « Poids FSRS personnalisés ». Les poids NE sont PAS
  copiés dans l'état (seul le booléen l'est) → un refit d'engine.js atteint l'utilisateur.
  **Revue adversariale (3 lentilles → vérif, 6 confirmés) — corrigés AVANT push** : (a MAJEUR) le rejeu
  traitait les cartes migrées comme neuves (init) alors que le moteur COMPTE leur 1re révision (S←itv) —
  elles DOMINENT (66%) → amorçage S←itv proxy (elapsed₀) + D←easeToD(ease), révision comptée ;
  (b MAJEUR) le canal difficulté suivait la note plafonnée au lieu de gradeD brut → réintroduisait le
  cliquet de D corrigé en v64 → reconstruction de gradeD depuis `kind` (dissociation v64) ; (c MAJEUR)
  poids livrés = cliquet de D (w6=4/w7=0.001 aux bornes, +2.6× révisions sur cartes ratées) + 5/17 poids
  épinglés = sur-apprentissage → **on ne fitte QUE le bloc identifié** (S0 + croissance court/moyen),
  w6,7,9,12,14,16,17,18 GELÉS au générique ; (d nit) `fsrsW()` repli `|| FSRS.W` (markKnown indexe direct).
  **LEÇONS : (1) un fit FSRS doit rejouer EXACTEMENT le moteur — cartes migrées (seed≠init) et
  dissociation S/D des notes plafonnées sont les deux pièges ; (2) sur peu de jours calendaires, geler
  les poids non identifiables (dynamique de D, cartes mûres, Easy) au générique évite le cliquet et le
  sur-apprentissage — n'ajuster que ce que les données contraignent.** ⚠️ **RÉAFFINER début sept. 2026**
  (relancer `python tools/fsrs_fit.py --fit <export> --out <w.json>`) quand les intervalles longs seront
  peuplés ; dégeler alors la dynamique de D/mûres. 70 tests. CACHE `sori-v81`.
- **v48 (Progrès : maîtrise par niveau + vitesse)** : deux visualisations dans `renderStats`.
  (1) **📊 Ta maîtrise par niveau** : une barre par bande CEFR = `mas[b]/tot[b]` où `mas`=items
  `stage>=4` et `tot`=items du niveau (via `EXTRA[id].cefr`), + ligne « tu travailles le <bande la
  première <80%> ». C'est l'**image de niveau toujours à jour** tirée des données stockées (bien plus
  fiable que le test one-shot `placement.js` — insight user). CSS `.levelbars/.lvlrow/.lvltrack/.lvlfill(.work)`.
  (2) **Nouveaux mots — 14 jours** : bar chart de `ST.intro[jour]` (déjà loggé, jour→count persistant)
  + « ≈ N mots/jour cette semaine ». Mesure l'EXPOSITION (pas la rétention). CACHE `sori-v48`.
- **v73 (le son et le sceau — demande user : sons thématiques, tampon animé, icône à jour)** :
  ① **Thème sonore « encre & papier »** : les 2 bips oscillateur de `sfx()` remplacés par du BRUIT
  FILTRÉ (zéro asset audio) — helpers `actx()` (contexte + buffer de bruit partagé `NOISE`),
  `paperVoice`/`toneVoice`. Juste = trait de plume (bandpass 4200→2400, 90 ms) ; faux = frottement
  sourd + sine grave ; `sfxStamp()` = coup de tampon (sine 96→62 Hz + claque de bruit) ;
  `sfxTick()` = clic feutré sur TOUT toggle (2 listeners délégués document : click `.num-mode`,
  change checkbox). Volumes bas exprès (~600 réponses/j). Tout respecte `ST.set.mute`.
  ② **Le tampon SE POSE** : `@keyframes stamp-in` (.32 s, opacity+rotate+scale, un seul rebond sec)
  sur `.dojang`, `prefers-reduced-motion` → none ; son calé sur l'impact
  (`if(PENDING===0 && !NAV) setTimeout(sfxStamp, 170)` dans l'écran de fin). UN moment orchestré,
  rien d'autre n'est animé.
  ③ **Icônes PWA « Encre & sceau »** : `tools/make_icons.py` réécrit (fond encre PLEIN pour
  maskable, 소리 en NanumMyeongjo-Bold, carré-sceau vermillon posé en signature au bout du trait
  du 리 ; rendu 4x + LANCZOS ; TTF non versionné — URL OFL dans l'en-tête du script, repli Batang).
  L'icône Android (WebAPK) se met à jour avec le délai du système (ou réinstaller la PWA).
  Vérifié preview : graphe audio construit et `running` après geste, 0 exception, animation
  `stamp-in .32s` calculée, 0 nouvelle erreur ST.errors. 61 tests. CACHE `sori-v73`.
  **Revue adversariale (2 défauts, corrigés)** : (a) la zone sûre maskable est le CERCLE de rayon
  0.40·S (spec W3C), PAS le carré des 80 % — le sceau débordait (r=240 px > 204.8) → clamp RADIAL
  dans make_icons.py (mesuré 196.7) ; (b) `applyImportedState` re-rendait l'écran de fin avec
  NAV=false → coup de tampon sonore après une restauration cloud → encadré `NAV=true`.
  ⚠️ Pièges preview re-confirmés : onglet `hidden` → transitions/animations CSS gelées ; et le
  mute était actif dans le navigateur de preview (toujours vérifier `ST.set.mute` avant de
  conclure que l'audio est cassé).
- **v72 (Exercices sans les deux bleus — maquette artifact 2f01481b validée user)** : la page
  Exercices restait « intermédiaire » entre les deux styles. Diagnostic : (1) les cases à cocher
  des modes n'avaient AUCUN accent-color → bleu Chrome par défaut ; (2) le céladon #7CC7AC, trop
  saturé, tirait au cyan sur l'encre ET servait de décoration (pill « jouer », `.num-hangul` en
  `--acc`, badges « niv ») ; (3) les listes `.list .item` = boîtes génériques jamais redessinées
  en v69. **Trois règles** : ① **coché = tamponné** — plus AUCUNE case à cocher visible : tuiles-
  tampon dans numbers.js (`<button class="num-mode">` + carré `.st` vermillon incliné, exemples
  hangul par mode) et `input[type=checkbox]` GLOBAL restylé en interrupteur-sceau (appearance:none,
  pouce = le carré du streak/끝 ; l'input natif reste dans le DOM → Réglages inchangés côté JS) ;
  ② **céladon REGLACÉ** `--cel/--acc/--ok:#93BFA6`, `--cel-dim:#4F7561` (thème encre seulement —
  les 4 autres gardent leurs accents) + doctrine : céladon = réussite/progression SEULEMENT,
  `.pill.stage` neutre, `.progressbar>div` en cel-dim, `.num-hangul` en hanji myeongjo ;
  ③ **du carton au REGISTRE** — `.list/.item` global : fond transparent, hairlines, `.kr` myeongjo
  1.2rem (scènes + dico + « À retravailler » héritent) ; scenarios.js réécrit en registre : mot-lieu
  hangul en ancre (`PLACE` : 식당/택시/호텔/약국/편의점/시장), record en points `.rec`, scène
  parfaite tamponnée `.perfect` 완벽, la LIGNE entière est le bouton (pill « jouer » supprimée) ;
  verdict de scène `.verdict` au filet céladon/sceau + « À retenir » (fin des ✓/✘/💡). Au passage :
  3 émojis v70 rescapés retirés (🏆, ⏳ de « Temps estimé », ⚠️ de la modale restauration — le ⏳
  avait échappé au scan v70 : U+23F3 hors plage du regex). Vérifié preview : 0 case native visible,
  tampons/registre/verdicts aux bonnes couleurs, garde-fou « aucun mode », dico 31 hits en registre,
  fantôme de bordure sur liste vide corrigé (`.list:empty`). 61 tests. CACHE `sori-v72`.
  **Revue adversariale (2 défauts, corrigés)** : hairline fantôme sous le dico (la liste de
  résultats existe VIDE avant toute requête → `.list:empty{border-top:none}`) ; commentaire
  `.pill.stage` complété (app.js aussi consommateur, pas seulement search.js). Vérifié sans
  défaut : checkbox global vs modules dormants (exam/player s'insèrent proprement), renderList
  appelé de 2 endroits, thèmes (toutes les nouvelles classes n'utilisent que des vars définies
  par thème), pas de collision `.t/.s/.place/.rec/.perfect/.chev/.verdict`.
  ⚠️ Leçon (2e fois) : les vérifs de transitions CSS en preview mentent quand l'onglet est
  `visibilityState:"hidden"` — transitions GELÉES aux valeurs de départ ; neutraliser les
  transitions (`*{transition:none}`) avant de lire les computed styles.
- **v71 (REPRISE intra-journée — demande user, validée après analyse)** : la stabilité réelle d'une
  vraie nouveauté est ~0,2 jour (≈5 h — mesuré : 69 % à J+1) et l'user ouvre l'app plusieurs fois
  par jour → les fragiles du jour sont maintenant retouchées entre les sessions, pas seulement le
  lendemain. **Mécanique** : `repriseQueue(dueSet, t)` (constantes `REPRISE_ON/MAX=12/GAP_MIN=150`)
  scanne le rlog du jour — cibles = cartes **RATÉES aujourd'hui** (grade 1) ou **INTRODUITES
  aujourd'hui** (toutes entrées du jour à elapsed<1 et rien avant dans le rlog) ; dernier contact =
  minuteDuJour du journal, complété par **`ST.rep`** (champ racine ADDITIF `{d, m:{id:minute}}`,
  remis à zéro chaque jour) car les vues blanches ne journalisent pas — sans lui, re-proposition en
  boucle. Exclusions : déjà due (pas de doublon), sus, contact < 2 h 30, heure inconnue (vieilles
  entrées 4-6 champs). Injection EN TÊTE de file (hors cap, ≤12), semée dans CONSOL après la purge
  v68 → **vues BLANCHES** (réussie = entraînement pur, zéro FSRS/rlog ; ratée = vrai échec) avec
  pill « reprise ». **Compatibilité FSRS : par construction** (elapsed<1 gelé ; la voie « comptée »
  = poids court-terme w17/w18 de FSRS-5, volontairement non activés — à reconsidérer après le fit
  Phase B). Vérifié preview : sélection (ratée d'abord, trop-récente/non-fragile/déjà-due exclues),
  vue blanche = zéro delta d'état, ST.rep écrit, PAS de re-proposition après contact, session
  jusqu'au sceau, 0 erreur console. 61 tests. CACHE `sori-v71`.
  **Revue adversariale (3 mineurs, corrigés)** : pill « reprise » sur un marqueur DÉDIÉ `REPRISE_IDS`
  (sous-ensemble de CONSOL — sinon les consolidations v68 intra-session portaient la pill à tort ;
  persisté dans `ST.sess.rp`) ; `ST.rep` + `REPRISE_IDS` couverts par armUndo/undoLast (trinité
  undo/reprise/rebuild, leçon v68) ; ⚠️ **la reprise vit dans le rlog → elle est INERTE en mode
  legacy** (la branche legacy ne journalise pas — assumé, le rollback legacy gèle aussi cette feature).
- **v70 (FINITION de la refonte — « ça fait mélange, je vois encore des émojis »)** : la v69 avait
  volontairement épargné les cartes-graphes v63/v66, les Réglages et les modules — le user a tranché :
  TOUT nettoyer. Balayage exhaustif (59 retouches, 6 fichiers) : app.js (titres des cartes-graphes,
  Sangsues, Voix, Sauvegarde, dico/rapport/historique, TOUS les labels des Réglages et leurs messages
  de statut, pills production/compréhension, « Continuer » passé en ghost — le sceau reste rare),
  numbers.js (titre, 4 labels de mode, haut-parleur SVG, fin en 끝), scenarios.js (titre, émojis de
  scénario masqués — les DONNÉES scenarios-data gardent leur champ emoji —, haut-parleur SVG, fin
  완벽해요/끝, inline border-left mort retiré), search.js + events.js (émoji d'événement masqué [données
  intactes], ✓, × typographique), typing.js. **Vérifié par BALAYAGE ÉMOJI du DOM** (regex U+1F000-1FAFF
  + dingbats sur body.innerText) : accueil / révision+trivia / exercices / réglages / dico = **AUCUN**.
  Restent émojis UNIQUEMENT dans les modules invisibles (quests/exam masqués v28, player/placement/
  structure/listen/drill dormants) — à nettoyer si réactivés. 61 tests. CACHE `sori-v70`.
- **v69 (REFONTE VISUELLE « Encre & sceau » — maquette validée user)** : le user trouvait le visuel
  « dégueulasse » — diagnostic : pas la palette (thèmes soignés) mais l'EXÉCUTION (émojis-icônes,
  aucune échelle typo, accent partout, tout au même poids). Refonte **CSS + templates, AUCUNE logique** :
  (1) **style.css réécrit** — palette par défaut : encre #10141B / hanji #EDE9E0 / **sceau #E4584A**
  (= --acc2/--ko : action, accompli, attention) / **céladon #7CC7AC** (= --acc/--ok : progression).
  TOUS les noms de classes conservés → les 4 anciens thèmes restent fonctionnels (surcharge de variables).
  (2) **hangul d'affiche en myeongjo** : `docs/fonts/nanum-myeongjo-bold-sub.woff2` (124 Ko, OFL),
  **sous-ensemble du deck** généré par `tools/make_font.py` (⚠️ À RELANCER après toute vague de contenu ;
  glyphe manquant → fallback système sans casse). Appliquée via --kr-display à .big-kr/.hint2/.feedback
  .kr/.opts .kr/.chip/.npc-kr/.wbk/.tkr/.brand. Dans ASSETS (hors-ligne).
  (3) **zéro émoji dans le chrome** : tabs + en-tête en SVG inline (ids inchangés), haut-parleurs SVG
  (const SVG_SPK), daycount nu, combo ×N, boutons sans glyphes. Les émojis des cartes-graphes v63/v66
  (l'user les a écrites) et des Réglages sont CONSERVÉS volontairement.
  (4) **accueil = héros** : salut selon l'heure (좋은 아침/오후/저녁), streak 7 points (aujourd'hui =
  carré-sceau), CTA vermillon plein (id goreview conservé), ligne « Départ pour la Corée J−x »
  (constante 2026-10-01). Le lanceur-carte disparaît ; les cartes v63/v66 du user restent en dessous.
  (5) **fin de session = le sceau** : tampon .dojang « 끝 » + « 오늘 끝. » (si PENDING>0 : 수고했어요,
  pas de tampon) ; boutons en ghost.
  (6) **intervalle résultant sous chaque note** (gradeButtons) : prévisualisation EXACTE via
  fsrsSchedule avec les MÊMES options que applyAnswer (plafond, gradeD, fuzz id+date) — masquée en
  mode legacy. Bien porte la classe .ok (accent céladon).
  (7) **thème « encre » par défaut** (themes.js, classe .theme-encre = :root nu) + migration one-time
  `sori-theme-mig` (seoul stocké → encre ; un choix postérieur est respecté). theme-color #10141B.
  Vérifié preview : police chargée (document.fonts.check), héros/streak/J−81, binaire « Encore·re-vu /
  Bien·13 j », 4 notes « re-vu/6 j/15 j/40 j », myeongjo partout où voulu, sceau 끝, 5 thèmes commutables,
  0 erreur console, 61 tests. CACHE `sori-v69`. **RESTE assumé : émojis des labels Réglages + titres des
  cartes-graphes ; modules annexes (numbers/scenarios/search) héritent de la palette sans re-design.**
- **v68 (LOT MOTEUR — audit du pipeline de révision, 31 constats vérifiés dont 30 retenus)** : demande
  user (« on a fait un système un poil bancal, fais une revue précise »). Audit 4 lentilles × réfutation
  chiffrée (chaque nombre recalculé en EXÉCUTANT engine.js, souvent Monte-Carlo). Décisions user :
  triage-à-l'introduction REJETÉ (« mes mots connus sont fragiles, je les confonds à une lettre près »
  — l'échelle d'intro désambiguïse les sosies, ce n'est pas du gaspillage) ; idem « réponse rapide =
  facile » rejeté ; lot moteur complet ACCEPTÉ ; rétention 0.85 = son réglage (conseillé, pas codé).
  Livré :
  (1) **fuzz d'intervalle** (engine `fuzzInterval`, DÉTERMINISTE FNV-1a id+date, ±max(1, 5%·i), i≥3,
  borné [2, maxItv], identité sans clé → rétrocompatible ; opts.fuzz de fsrsSchedule ; markKnown non
  fuzzé) — désynchronise les cohortes (échéances mesurées 1..119/j) ;
  (2) **alternance DÉTERMINISTE** production/compréhension au stage 3+ : `(it.ok+it.ko)%2` au lieu de
  Math.random par rendu (6% des cartes n'avaient AUCUNE production sur 4 révisions ; écart de
  stabilité ×13 entre extrêmes ; le re-rendu re-tirait l'exercice) ;
  (3) **rattrapage post-lapse `lp`** (champ additif d'item, eff().lp) : échec d'une carte MÛRE
  (S≥7) → lp=2 → rec5 forcé au stage 3+ jusqu'à 2 succès production (rec5/type) — la reconstruction
  coûtait +48% vs FSRS nominal à cause du tirage recrev plafonné ;
  (4) **re-vus intra-session de consolidation** (rétention J+1 des vraies nouveautés : 69% mesuré vs
  91% supposé) : Map `FAILPOS` + Set `CONSOL` (transitoires, perdus à la reprise = dégradation douce).
  Échec → position mémorisée ; re-vu réussi à <3 cartes d'écart = vue BLANCHE (mémoire immédiate :
  aucun crédit, la carte reste due) ; à ≥3 = crédit + consolidation à +20-30 cartes ; 1re exposition
  réussie d'une vraie nouveauté → consolidation à +8-12. **Vue blanche = exercice joué + stats du jour,
  mais AUCUNE replanification (pas de setItem/rlog/stage)** ; une vue blanche RATÉE redevient un échec réel ;
  (5) **file** : les nouvelles n'entrent que sous le cap (`slots = min(newPerDay−intro, cap−dues)`,
  comportement Anki) ; si débordement, coupe par récupérabilité CROISSANTE (on écarte les moins à
  risque, plus au hasard) ; `reviewMoreQueue` sert les échues du jour d'abord (leur R=1.0 à elapsed 0
  les reléguait en queue) ;
  (6) hygiène : filtre `!sus` dans learnMoreQueue/introduceCards/bossCandidates (défense en profondeur),
  migration one-time `adapMig` (adaptive=false hors legacy — minait le rollback), bouton « Je le sais »
  affiché si `itv<14` (il s'éteignait au stage 4 avec 1-2 révisions à purger), boss marqué DORMANT.
  **Pistes AUDITÉES et non retenues** : tri de la file du jour (aucun effet FSRS, grain jour), retouche
  des poids à la main (w15 sur 2-imposé, S0 surestimé ×5.5 → c'est le travail du fit Phase B, le rlog
  v65 kind/rt le permet), MAX_ITV 365 (post-départ). 61 tests. Vérifié preview (alternance, lp, gap<3
  blanc / ≥3 crédit+consol, consolidation 1re exposition, zéro delta d'état sur vue blanche). CACHE `sori-v68`.
  **REVUE ADVERSARIALE v68 (13 constats, 12 confirmés) — tous corrigés dans le même lot** :
  (a) MAJEUR, undo × FAILPOS/CONSOL : `armUndo` ne snapshotait pas les transitoires → un mis-clic
  « raté » annulé puis rejoué juste devenait une vue BLANCHE (bonne réponse jetée en silence). Fix :
  snapshot `failpos/consol/pending` dans UNDO + restauration. Vérifié preview (mis-clic→undo→Bien =
  crédit réel, stage 3→4, S 5→27.7).
  (b) marqueurs périmés : FAILPOS/CONSOL jamais purgés au rebuild de file (leaveReview puis lendemain
  dans le même process = positions d'un autre référentiel) → `clear()` à chaque nouvelle file
  (rebuild + reviewmore + learnmore).
  (c) kill Android : `saveSess` persiste désormais `fp`/`co` (champs ADDITIFS de ST.sess) et la reprise
  les restaure — sinon les copies de consolidation de la Q sauvée redevenaient des révisions réelles
  (stage+1 gratuit).
  (d) `lp` gaté à l'écriture (mot pouvant voir rec5/type : pas les phrases, pas le recto en mode
  Production séparée — sinon bloqué à 2 à vie) et géré dans les DEUX planificateurs (un rollback
  legacy ne verrouille plus le rec5 forcé).
  (e) blanc gap<3 → `PENDING++` (l'écran « Tout est à jour ! » ne ment plus, la carte restait due) ;
  (f) tri de coupe mémoïsé (Map avant sort) + ratées du jour prioritaires dans la coupe (leur R=1.0
  les faisait écarter en premier) ; (g) `introduceCards` respecte le budget PAR GROUPE (une paire
  recto+verso ne déborde plus le cap) ; (h) `markKnown` fuzzé aussi (cohorte « Je le sais » sinon
  synchronisée à J+21). 61 tests.
- **v67 (retrait de l'exercice « Structure de phrase »)** : décision user après essai réel (« je n'en
  vois pas l'intérêt au final » — 9 réponses le 07/07, 7/7 après le fix v62, plus jamais rouvert).
  Retiré : le bloc SORI_STRUCTURE de `renderExercices` (l'onglet Exercices = nombres + simulations).
  **CONSERVÉ (dormant, convention placement.js)** : `docs/structure.js` chargé (index.html + ASSETS),
  `tests/structure.test.mjs`, le contenu `EXTRA[id].base` des 981 phrases (contrat additif — jamais de
  suppression de champ), `ST.strPos` (inerte). Réactivation = recâbler le bloc dans renderExercices
  (cf. v59/v62). Le kind `structure` reste dans les stats historiques. CACHE `sori-v67`.
- **v66 (livré par l'user depuis une autre machine)** : progression de niveau en graphiques (retour
  rapport 🐞, commit `f957518`, doc à compléter par lui).
- **v65 (OBSERVABILITÉ — « pour bien décider a posteriori, il faut avoir bien loggué »)** : audit demandé
  par l'user (« tu récupères toutes les exceptions ? tu distingues tous les types d'exercices ? »). Constat :
  exceptions JS = RIEN (catch(e){} muets partout), échecs d'auto-backup cloud AVALÉS (jeton expire
  2026-12-31 → arrêt silencieux), fast-track/undo non comptés, ni heure ni temps de réponse au journal.
  Ajouts (tous ADDITIFS dans l'état, embarqués dans la sauvegarde cloud → **à LIRE à chaque analyse,
  comme state.reports — P12 étendu à `state.errors`**) :
  (1) **`ST.errors`** (cap 50, dédup consécutive msg+src avec compteur `n`) : `logErr(type,msg,src)` +
  handlers globaux `error`/`unhandledrejection` (jamais de throw, tab contexte) ; `autoCloudBackup`
  logge ses échecs (type `cloud`).
  (2) **`ST.rlog` passe à 7 champs** : `[date, id, note, elapsed, kind, rt(dixièmes de s, cap 600),
  minuteDuJour]` — hésitation + patterns circadiens pour le fit/analyses. Entrées 4 champs (≤v63) et
  5 champs (v64) restent valides, segmenter par longueur. **RLOG_CAP 10000→8000 = BUDGET CLOUD**
  (8000×~55 o ≈ 440 Ko, état ~600 Ko brut → ~800 Ko base64, limite API ~1 Mo — ne pas remonter sans refaire le calcul).
  (3) **`ST.log[j].known`** (fast-track « Je le sais » — avant, usage invisible, inféré par heuristique)
  et **`ST.log[j].undo`** (taux de mis-clics).
  (4) **`ST.vlog`** `[[date,"vNN"],…]` (cap 50) au boot via `caches.keys()` — borne les changements de
  RÉGIME de notation (v58/v64) pour le fit Phase B.
  Vérifié preview (exception+rejet capturés, vlog posé, entrée 7 champs rt=148/min=1425, known=1,
  undo→pop rlog+compteur), 60 tests. CACHE `sori-v65`. **Ce qui reste HORS de portée (assumé) : console
  téléphone, réseau, appareil — on ne voit QUE ce que l'app écrit dans son état.**
  **REVUE ADVERSARIALE v65 (6 confirmés) — correctifs intégrés** :
  (a) MAJEUR, TDZ : `typeof TAB` dans logErr THROW avant l'init de `let TAB` (typeof ne protège pas la
  TDZ) → une erreur au BOOT était avalée — le cas exact que la couche devait capturer. Fix : lecture de
  TAB isolée dans son propre try.
  (b) MAJEUR, **BOMBE BUDGET CLOUD** : le poste dominant de l'état n'est PAS le rlog mais **ST.items
  (~84 o × cartes touchées ≈ 673 Ko à deck complet)** → l'export dépassera la limite API ~1 Mo vers
  l'automne 2026 ; sauvegarde ET restauration casseraient avec des messages TROMPEURS (« refus API
  jeton ? », « hors ligne ? »). Mitigé : garde de taille dans cloudBackup (logErr au-delà de 700 Ko).
  **Chantier prévu avant sept. 2026, implémenté en v165 (2026-10-05)** : compaction sans perte
  des items et du rlog à l'export cloud (§3.5), sans second fichier ni suppression d'erreurs.
  Pour Phase B : l'historique complet au-delà du FIFO =
  union des snapshots quotidiens datés `exports/sori-export-*.json` (archive de facto).
  (c) filet d'erreurs PRÉCOCE : 16 scripts se chargent avant app.js — SyntaxError amont/crash du boot
  étaient invisibles. Fix : inline `<script>` en tête d'index.html → clé SÉPARÉE `sori-earlyerrs`
  (cap 20, ne touche jamais sori-state-v1), drainée dans ST.errors au boot (marqueur `[avant-boot]`).
  (d) save() de logErr déplacé dans la branche « nouvelle entrée » (une rafale dédupliquée ne sérialise
  plus ~600 Ko en boucle) ; (e) rejets-objets : message dérivé (JSON.stringify) au lieu de
  « [object Object] » qui fusionnait des causes distinctes sous la dédup ; (f) fenêtre rlog à ~670
  rév/j ≈ 12 j glissants — assumé, cf. (b) snapshots datés. Vérifié preview : earlyerrs drainée
  `[avant-boot]` + clé nettoyée, 2 rejets-objets → 2 messages JSON distincts.
- **v64 (la stabilité ne grimpe vite que sur la PRODUCTION sans aide)** : retour user affûté — le rappel
  indicé (1re syllabe = indice énorme en coréen, « fausse impression de savoir ») et le sens inversé
  (KR→FR = direction facile) créditaient Bien(3) comme un rappel pur → une carte pouvait atteindre le badge
  « maîtrisée » (stage 4) par QCM→indice→sens inversé SANS avoir jamais produit le mot sans aide, avec S
  gonflée sur la compétence facile (mesuré en preview : un recrev juste faisait S 3→21 j ; plafonné → 7 j).
  Fix (validé par AskUserQuestion, choix « production d'abord ») : **`KIND_MAXGRADE rec4:3→2, recrev:3→2`**
  (build reste 3 = seule production des phrases ; typing inchangé — l'arbitrage faute-de-frappe existe déjà).
  `gradeButtons` : si `maxG<=2` → paire binaire Encore/Bien (une seule note positive possible, crédit 2 en
  interne, précédent v58 QCM) — condition `grade4 !== false && maxG > 2`. Le stage grimpe TOUJOURS à chaque
  succès (les exercices durcissent) ; seule la CROISSANCE de S est tempérée (w15=0.2315). + **métrique honnête
  « ancrées »** : fin de session et popin « Cartes maîtrisées » affichent `stage>=4 && itv>=14` (« maîtrisée »
  = a grimpé l'échelle ≠ ancrée en mémoire). Vérifié preview (état piloté 2 cartes + sus sur le reste du deck,
  Math.random forcé : rec4 binaire note 2, recrev binaire note 2 stage 3→4, rec5 4 boutons note 3, écran fin
  + popin, 0 erreur console). CACHE `sori-v64`. **LEÇON : sur une échelle d'exercices, le plafond de note doit
  refléter l'AIDE (indice) ET la DIRECTION (compréhension vs production) — sinon le planificateur espace des
  mots que l'user sait reconnaître mais pas produire (le biais exactement dans le mauvais sens pour un voyage).**
  **REVUE ADVERSARIALE (2 lentilles + réfutation, 7 confirmés) — correctifs intégrés au même lot** :
  (1) MAJEUR, la note plafonnée nourrissait AUSSI `fsrsNextD` → D dérivait en cliquet vers ~9,8 (point fixe
  mesuré sur le moteur réel ; une carte parfaitement connue convergeait vers la D d'une leech, et le facteur
  (11-D) freinait même les rec5 non plafonnés : +48 % de révisions/an). Fix : **dissociation des canaux** —
  `fsrsSchedule(it, G, today, {gradeD})` : S suit G (plafonné, pénalité w15 = l'intention), **D suit
  `opts.gradeD`** (la note réellement choisie, transmise brute par `gradeButtons`→`afterAnswer`→`applyAnswer`).
  Sans l'option : comportement inchangé (rétrocompatible). Test dédié (60 tests). Vérifié preview : recrev
  « Bien » → S=7.216 (freinée) / D=4.992 (=canal 3) au lieu de D=5.799.
  (2) MAJEUR (dormant), en mode « Production séparée » (reverse ON) la carte recto ne voyait QUE recrev →
  plafond 2 À VIE sans échappatoire. Fix : `maxGradeFor(it, kind)` — recrev sur une carte recto en mode
  reverse = exercice CANONIQUE (pas « aidé ») → plafond 3.
  (3) mineur, undo × RLOG_CAP : à 10 000 entrées, push+splice laissait la longueur inchangée → l'entrée
  annulée restait. Fix : marqueur `UNDO.rlogPushed` posé par `logReview`, consommé par `undoLast` (pop).
  (4) mineur, `.g4row{gap:6px}` était morte (perdait contre `.row{gap:10px}` déclarée après) → `.row.g4row`.
  (5-7) nits : tooltip « 4 boutons » précisé (rappel SANS AIDE seulement), commentaire v63→v64, double
  `BASE_IDS.map(eff)` de l'écran de fin factorisé. **BONUS journal : `rlog` gagne un 5e champ ADDITIF `kind`**
  (`[date,id,noteplafonnée,elapsed,kind]`) → le fit Phase B pourra distinguer un 2 CHOISI d'un 2 IMPOSÉ et
  segmenter par type d'exercice (les vieilles entrées à 4 champs restent valides). **PIÈGE re-confirmé en
  preview : le cache heuristique du navigateur sert un engine.js périmé après édition — `fetch(url,
  {cache:"reload"})` puis reload avant toute vérification (cf. gotcha v16).**
- **v63 (livré par l'user depuis une autre machine)** : Stats — niveau actuel, ETA vers le niveau suivant,
  graphes succès & maîtrise/jour (commit `6e2751d`, doc à compléter par lui).
- **v60-v61 (livrés par l'user depuis une autre machine — doc à compléter par lui)** : `v60` = bouton 🔊 au
  rappel pour réécouter le mot pendant la notation ; `v61` = clic sur le n° de version (Réglages) → historique
  des versions. (Détails non documentés ici : commits `aa5164d` / `40ef703`. Signalés pour ne pas laisser de
  trou dans la numérotation des CACHE `sori-vNN`.)
- **v62 (Structure : démarrage FACILE -> DUR)** : retour user — l'exercice v59 tirait le pool AU HASARD
  (Fisher-Yates global), il est tombé direct sur une phrase difficile (un proverbe C1 de 9 mots) et a
  abandonné (« trop dur »). Fix en deux temps : (1) `renderExercices` (app.js) **trie le pool facile->dur**
  = `nb de mots (kr.split(" ")) ASC, puis niveau CEFR (LVL_RANK) ASC, puis longueur kr, puis id` (cefr
  absent → rang B1) ; (2) `structure.js` parcourt le pool trié par **`rampOrder(n, rng, win=6)`** (fonction
  PURE exportée dans `SORI_STRUCTURE.pure`) = mélange PAR FENÊTRES de 6 → garde « les faciles d'abord » tout
  en variant l'ordre d'une série à l'autre ; `pick()` avance via un pointeur `ptr` (au lieu d'un
  `order.pop()` sur un shuffle global). Invariant testé : chaque fenêtre de sortie ne contient QUE ses index
  d'entrée (aucune phrase dure ne remonte). **Nouveau `tests/structure.test.mjs`** (6 tests : permutation
  exacte, faciles-d'abord, déterminisme, non-identité, win par défaut, n=0/1) → **59 tests**. Vérifié preview
  (pool 583 : 1re carte = `내일 뭐 해요?` A1 3 mots ; les 10 premières toutes A1 3 mots ; reveal + décompo OK ;
  0 erreur console). **Revue adversariale 3 lentilles via Workflow → 1 défaut MAJEUR rattrapé** : le curseur
  `ptr`/`order` vivait UNIQUEMENT dans la fermeture de `renderCard`, recréée à chaque changement d'onglet
  (l'app ouvre sur Progrès, `renderExercices` ne tourne qu'au switch → nouvelle fermeture `ptr=0`). Comme
  `rampOrder(win=6)` mélange PAR fenêtres, la 1re série d'une visite tire toujours dans {0..11} → un débutant
  faisant ≤1 série/visite serait resté **bloqué sur les 12 phrases les plus faciles** (571/583 = 97,9 %
  inatteignables). **Correctif** : persister la position via **`ST.strPos`** (racine, additif, init loadState +
  applyImportedState) ; `renderCard` reçoit `startPos` (entrée) et émet `onPos(pos)` (sortie → `save()`), comme
  `scenarios.js` (getBest/setBest) — le module ne touche TOUJOURS pas localStorage. `pick()` amorce `ptr` depuis
  `startPos` (borné/wrap) → la rampe facile→dur progresse ENTRE les visites, tout le pool est atteignable. Vérifié
  preview (2 fermetures successives = 0 recouvrement de phrases ; pos 300→4 mots A2, pos 560→6 mots B1/B2 ;
  câblage réel : strPos 0→2 dans localStorage). Rétrocompat : exercice autonome (télémétrie seule), aucune
  donnée SR touchée ; `ST.strPos` défaut 0. CACHE `sori-v62`. **LEÇON : un tri « facile d'abord » sans état
  persistant = mur silencieux ; la revue adversariale a échangé un défaut visible (proverbe C1 en 1er) qui en
  cachait un pire (98 % du pool gelé). La progression d'un exercice « sans SR » doit quand même persister.**
- **v59 (exercice « Structure de phrase » — particules & conjugaison)** : demande user (travailler les
  particules qu'il confond). Nouvel exercice AUTONOME (comme numbers/scenarios, PAS de répétition espacée)
  dans l'onglet Exercices. Principe : phrase en FR + **vocabulaire de base** (lemmes sans grammaire) →
  l'apprenant devine la phrase KR complète (particules/conjugaison/ordre) DANS SA TÊTE → « Montrer » →
  révèle le KR + décompo mot-à-mot + construction (données v56) → **auto-évaluation** (✗/✓, série de 10).
  Aucune saisie/construction dans l'app (choix user). Module `docs/structure.js` (IIFE, CSS injecté,
  `SORI_STRUCTURE.renderCard(container, {pool, speak, onAnswer})`, zéro état persistant). `renderExercices`
  construit le pool = phrases ≥3 mots ayant `EXTRA[id].base` + `words`. **Contenu** : `EXTRA[id].base`
  = `[[lemme_kr, sens_fr], …]` (forme dictionnaire, particules/terminaisons retirées) généré pour les
  **981 phrases** via workflow `sori-phrase-basewords` (gen→vérif native) + `tools/merge_basewords.py`.
  Ajouté à index.html (script) + sw.js (ASSETS). Vérifié preview (rendu + vraies données : « ensoleillé »
  → base 햇볕/잘/들다 → 햇볕이 잘 들다 + décompo/construction). **extra.js ~2,5 Mo.** CACHE `sori-v59`. 53 tests.
- **v58 (plafond de note par difficulté d'exercice — piège des 4 boutons)** : retour user juste — la
  difficulté de l'exercice monte avec le stade (QCM→indice→sans aide→écrit), mais FSRS suppose un test
  de rappel constant → un « Bien » sur un QCM (reconnaissance facile) gonflait la stabilité à tort.
  Fix : `KIND_MAXGRADE = {qcm1/2/3:2, build/rec4/recrev:3, rec5/type:4}` ; `afterAnswer` calcule
  `G = ok ? min(grade||3, maxG) : 1` (la note effective est **plafonnée par l'aide de l'exercice**).
  `gradeButtons` n'affiche que les notes atteignables (rappel indicé → 3 boutons, pas de « Facile » ;
  sans aide → 4). Effet : **QCM correct = Difficile(2)**, la stabilité ne grimpe qu'avec une vraie preuve
  de mémoire, et ça aligne montée de stade ↔ montée de stabilité. Vérifié preview (QCM→journal note 2,
  indice→3 boutons, sans aide→4 + Facile→note 4). CACHE `sori-v58`. 53 tests.
- **v57 (petits gains : notation 4 boutons + « je le sais déjà »)** : choix user.
  **(1) 4 boutons** — `applyAnswer(it, ok, grade)` et `afterAnswer(…, grade)` portent une note 1-4
  (1 Encore/Again · 2 Difficile/Hard · 3 Bien/Good · 4 Facile/Easy) ; FSRS l'utilise (w15 pénalité Hard,
  w16 bonus Easy), legacy reste binaire (utilise `ok`). Helper `gradeButtons(row, it, kind)` = 4 boutons
  si `ST.set.grade4` sinon 2 ; utilisé par `exoRecall` + `exoRecallRev` (QCM/build restent binaires).
  `ok = note≥2` (Hard/Good/Easy = pass). CSS `.g4row/.btn.g4`. DEF_SET `grade4:true` + toggle Réglages.
  **(2) Fast-track** — bouton `✓ Je le sais` dans l'en-tête si `stage<4` ; `markKnown(id)` planifie LOIN
  sans tester (FSRS : `S=max(21,W[3])`, `D=fsrsInitD(4)`, stage 5, dû à +~21j ; legacy : stage 5, itv 21) et
  **ne logge PAS** dans `ST.rlog` (déclaratif, ne doit pas biaiser le fit). Réutilise `.rev-actions`
  (re-ajouté au CSS, retiré en v47). Vérifié preview : 4 boutons (Facile→S 5→35, journal note 4),
  fast-track (stage 5, S 21, dû +21j, avance, 0 journal, masqué si stage≥4). CACHE `sori-v57`. 53 tests.
- **v56 (décomposition mot-à-mot + construction des PHRASES)** : demande user (« quand on traduit une
  phrase entière, un trivia qui explique les mots et leur construction »). **Rendu** : `showTrivia` affiche,
  pour une carte `type:phrase`, un bloc **« 📝 Mot à mot »** (une ligne par bout : `EXTRA[id].words`
  = `[[bout_kr, sens_fr], …]`) puis **« 🔧 Construction »** (`EXTRA[id].build`). Dégradation propre si absents.
  CSS `.wbreak/.wbrow/.wbk/.wbg`. **Contenu** : `words`+`build` générés pour **981 phrases multi-mots** via
  workflow `sori-phrase-breakdown` (36 lots × gen→vérif native adversariale ; la vérif a corrigé irréguliers,
  particules, typos coréennes). Fusion `tools/merge_phrase_breakdown.py <dossier_out>` (garde-fous : paires
  [str,str] non vides, build non vide). Intégrité : 981/981 avec words, recouvrement 981/981 (les bouts
  concaténés = la phrase), 0 sans build. **⚠️ extra.js pèse maintenant ~2,4 Mo** (parsé au chargement ;
  acceptable, ordre de grandeur < audio, mais à surveiller). CACHE `sori-v56`. 53 tests.
- **v55 (bouton « Réviser 10 cartes » : fragilité FSRS-native)** : le bouton v54 (créé par l'user)
  triait « fragile » via `stage`+`easeOf` (notions legacy). Depuis FSRS actif, le vrai « fragile » =
  **récupérabilité la plus basse** (proba de rappel maintenant). Ajout `cardRetrievability(it)` =
  `fsrsR(elapsed, S)` avec `S` = stabilité FSRS si présente, sinon amorcée depuis l'intervalle (cohérent
  avec la migration) → mesure unifiée en mode FSRS comme Classique. `reviewMoreQueue` trie par R croissant
  (au bord de l'oubli d'abord), puis ko, puis id, puis shuffle. Vérifié preview : sélectionne exactement
  les 10 R les plus bas du deck. CACHE `sori-v55`. 53 tests. (Analyse données user : FSRS actif, 209/1025
  cartes avec état FSRS, journal 637 rév., rétention mesurée 71% mais échantillon minuscule/biaisé fragiles
  court-intervalle — trop tôt, vrai diagnostic = fit Phase B ~2-3 sem.)
- **v54 (bouton « Réviser 10 cartes » — créé par l'user)** : révision anticipée à la demande sur la fin
  de session ; `reviewMoreQueue(n)` (fragiles d'abord). ⚠️ FSRS compte les révisions anticipées (reprogramme).
- **v53 (planificateur FSRS — Phase A)** : passage du SM-2-maison à **FSRS** (Free Spaced Repetition
  Scheduler, modèle DSR). Demande user. **Moteur pur** dans `engine.js` : `fsrsR`/`fsrsIntervalDays`/
  `fsrsNextInterval`/`fsrsInitS`/`fsrsInitD`/`fsrsNextD`/`fsrsSuccS`/`fsrsFailS`/`fsrsSchedule` + `easeToD`.
  Formules **FSRS-5** (19 poids par défaut, DECAY=-0.5, FACTOR=19/81) — **vérifiées mot pour mot vs
  ts-fsrs** par revue adversariale. Courbe R(t,S)=(1+F·t/S)^DECAY ; intervalle I=(S/F)·(Rd^(1/DECAY)-1)
  (à Rd=0.9, I=S). `S`=stabilité (jours), `D`=difficulté (1-10). **10 tests dédiés** (`tests/fsrs.test.mjs`,
  valeurs connues + propriétés) → 53 tests. **DEF_SET** += `scheduler:"fsrs"` (défaut), `fsrsRetention:0.9`.
  **app.js** : `applyAnswer` bascule sur `ST.set.scheduler` ('fsrs'/'legacy') ; en FSRS note binaire
  juste→Good(3)/faux→Again(1) ; `eff()` expose `S`,`D` ; échec = re-vu en session (i=0,d=today) comme legacy.
  **Migration NON destructive** (paresseuse, au 1er passage FSRS d'une carte existante) : `S ← itv`,
  `D ← easeToD(ease)` ; les due existantes ne sont pas réécrites ; le stage (exercice) évolue comme avant.
  **Journal `ST.rlog`** (compact `[date,id,note,elapsed]`, FIFO **RLOG_CAP=10000** ≈400 Ko pour ne pas
  casser la sauvegarde cloud GitHub ~1 Mo) → part dans `exportPayload` (state:ST) pour **fit hors-ligne
  des poids perso** (optimiseur Python, routine mensuelle du mainteneur). `undoLast` retire l'entrée de
  journal annulée (`UNDO.rlogLen`) ; `logAnswer` garde-fou `r.iLegacy||0` ; `loadState`/`applyImportedState`
  init `rlog:[]`. **Toggle Réglages** « 🧠 Algorithme » (FSRS/Classique, pas de reload) + « Rétention cible ».
  **Rollback = repli 'legacy' en un clic** (S/D restent inertes). Vérifié preview (défaut fsrs, carte neuve
  S₀=3.173, migration, échec, journal, undo, repli legacy, effet rétention) + **revue adversariale 2 lentilles**
  (formules EXACTES ; 3 correctifs : undo orphelin, plafond journal 40000→10000, rlog init import). CACHE `sori-v53`.
  ⏳ Phase B (~3-4 sem.) : fitter les poids perso depuis `rlog` de l'export cloud. Piège connu : boss fight
  (révision anticipée) est compté par FSRS (le legacy le neutralisait) — correct pour FSRS, à surveiller.
- **v52 (retour au deck SIMPLE : split recto/verso désactivé, l'inversé redevient un exercice alternatif)** :
  doute user (juste) — le split (v51) **doublait le deck (~15k cartes) pour un gain marginal** (le suivi
  séparé reconnaissance/production ne vaut pas ×2 la charge pour un débutant). `DEF_SET.reverse` → **false**
  (défaut). Migration UNE FOIS dans `loadState` (`if(s.reverseMig!==1){ s.set.reverse=false; s.reverseMig=1 }`)
  → bascule l'utilisateur v51 vers OFF, puis le toggle Réglages reste libre. Le code recto/verso reste
  **dormant** (réactivable via le toggle). **Nouvelle échelle carte-unique** (branche `reverse OFF` du
  dispatch) : niv 1 = QCM KR→FR · niv 2 = production FR→KR + 1re syllabe · **niv 3+ = alternance ~50/50
  production (sans aide) / sens inversé (compréhension KR→FR)** + hangul au sommet → l'inversé est un
  exercice ALTERNATIF testé à parité, SANS doubler les cartes. Les états verso (ST.items[…␞]) de v51
  restent orphelins/inertes (ALL_IDS=BASE_IDS). Vérifié preview : ALL_IDS=7997, migration one-time,
  dispatch 2 sens à parité au niv 3, 0 erreur. CACHE `sori-v52`. 43 tests.
- **v51 (recto/verso : compréhension et production en cartes séparées à maîtrise indépendante — Phase 2, RETIRÉ en v52)** :
  demande user. Chaque **MOT** a désormais 2 cartes : **recto** (compréhension KR→FR, id de base, état
  `ST.items[id]` — INCHANGÉ, score préservé) et **verso** (production FR→KR, id = base + `REV` (U+241E),
  état `ST.items[id+REV]`). Les phrases n'ont pas de verso. Mécanisme : `SEED_BY_ID` augmenté d'un seed
  verso par mot (partage kr/fr, stage/itv/due=0, enemy/kit=false, rev=true) ; `BASE_IDS`/`REV_IDS` ;
  `ALL_IDS = base(+verso si ST.set.reverse!==false)` → **tout le moteur (buildQueue/selectDue/pickNew)
  gère les verso sans réécriture**. Helpers `isRev`/`baseId`/`mateOf`/`introduceCards`. **Résolutions via
  `baseId`** : audio (`speak`), trivia/glose/cefr (`showTrivia`), note du récap SESSFAIL. `distractors`
  puise dans `BASE_IDS` (exclut la base de la réponse pour un verso → pas de doublon). **Dispatch** : verso
  = QCM FR→KR(1)→rappel+syllabe(2-3)→sans aide(4+)/hangul ; recto mot = QCM KR→FR(1)→rappel du sens(2+).
  Pill « 🔄 production » / « 👂 compréhension ». **Introduction CONJOINTE** (`introduceCards` : paires
  recto+verso) — mots neufs = les deux ensemble ; backlog (recto déjà connu) = verso seul, progressif.
  **Stats** : compteurs/barres via `baseItems` (pas ×2) ; « à réviser » et « deck abordé » corrects.
  **Réglage** `reverse` (DEF_SET, défaut TRUE) toggle Réglages → `location.reload()` (ALL_IDS figé au load).
  Migration : score de compréhension jamais touché ; production = compétence neuve, démarre à 0 (honnête).
  ⚠️ **DOUBLE la charge de révision** à terme (rollout limité par newPerDay). Vérifié en preview
  (14944 cartes, dispatch 2 sens, maîtrise indépendante, save/restore, reverse-off=v50, dico sans doublon)
  + **revue adversariale 4 lentilles** (2 bugs corrigés : SESSFAIL note & openPlacement cefr via baseId).
  CACHE `sori-v51`. 43 tests. Rollback instantané = réglage reverse OFF.
- **v50 (échelle d'exercices raccourcie — on atteint le rappel vite)** : retour user « trop de temps
  sur l'introduction (QCM) ». Le QCM couvrait 3 stades ; le principe pédagogique (le RAPPEL fait
  apprendre, pas la reconnaissance) veut qu'on y arrive vite. Nouveau dispatch dans `renderReview` :
  **MOTS** — stade 1 = QCM (KR→FR) · 2-3 = rappel + 1ʳᵉ syllabe (production FR→KR, amorti sur 2 stades
  pour ne pas brutaliser les cartes existantes) · 4+ = rappel sans aide (+ 25% rappel inversé du sens,
  saisie hangul au sommet). **PHRASES** — 1 = QCM · 2+ = construction word-bank (+35% rappel du sens à
  partir du stade 4). `exoQcmFr2Kr` n'est plus appelé (gardé pour la Phase 2 recto/verso). Migration :
  stades stockés inchangés (le score est préservé) ; les cartes déjà montées voient un exercice plus
  dur — c'est voulu. Impact mesuré sur la sauvegarde user : 100 mots stade 2 + ~180 stade 3 passent au
  rappel-indicé, pas au rappel sec. Vérifié en preview stade par stade. CACHE `sori-v50`. 43 tests.
  ⏳ Phase 2 (v51) : séparer recto (compréhension KR→FR) / verso (production FR→KR) en 2 cartes à
  maîtrise indépendante (`ST.rev` store), introduites ensemble ; fwd = `ST.items` existant (score gardé).
- **v49 (retrait du test de niveau)** : suite au choix user (« le supprimer »). Retiré le bouton
  `#goplc` « 🎯 Évaluer mon niveau » du lanceur + son câblage `onclick=openPlacement`. `placement.js`
  reste **chargé mais dormant** et `openPlacement()` reste défini (réactivable : re-ajouter le bouton).
  Les barres « maîtrise par niveau » (v48) remplacent le test one-shot. `ST.placement` (déjà écrit chez
  les users l'ayant passé) devient inutilisé, non lu. CACHE `sori-v49`.
- **v47 (retrait de l'UI de mise de côté — le batch a fait son job)** : user « le nettoyage a
  fonctionné, vire les machins, et pas de "Trop dur" ». Retirés : bouton `🚫 Trop dur` de la carte,
  section `🎚️ Niveau` des Réglages (🧹/↩︎), helpers `cleanAboveLevel/countAboveLevel/restoreSuspended/
  suspendedCount/isAboveLevel/userBandIdx/BAND_IDX`, CSS `.rev-actions`. **CONSERVÉ (mécanisme invisible)** :
  le flag `sus` (`eff().sus`), l'exclusion dans `buildQueue`, le saut à l'affichage (`if(it.sus){QPOS++…}`)
  et l'exclusion du compteur lanceur (`dueN`). → les ~163 cartes rangées sur le tel du user **restent
  rangées** ; plus aucune UI pour (dé)ranger. Pour réintégrer plus tard (quand il monte en B1) : re-coder
  un `restoreSuspended` (`for id: delete ST.items[id].sus`) ou re-run ciblé. CACHE `sori-v47`.
- **v46 (mettre de côté les cartes trop dures — réversible)** : le fix v44 empêche d'*introduire*
  des cartes trop dures mais celles **déjà en rotation** (phrases B1 lancées quand `newPerDay` était à
  100) reviennent comme échues. Ajout d'un flag `sus` sur l'état d'item (`eff().sus`), exclu de
  `buildQueue` (`.filter(it=>!it.sus)`) et sauté à l'affichage même dans une session sauvegardée
  (`if(it.sus){QPOS++;…}`). **Bouton `🚫 Trop dur`** dans l'en-tête de révision (range + avance).
  **Réglages → section 🎚️ Niveau** : `🧹 Ranger les cartes au-dessus de mon niveau (N)` =
  `cleanAboveLevel()` (suspend tout item `eff().stage>=1` dont `BAND_IDX[cefr] > placement.idx`,
  défaut A2) + `↩︎ Réintégrer` = `restoreSuspended()`. **Piège corrigé** : compter/ranger via
  `eff(id).stage` (pas `ST.items[id].s`) — une carte peut être en rotation via le seed Anki SANS delta.
  Le compteur du lanceur (`dueN`) exclut aussi les rangées. Vérifié (seed simulé A2) : 163 B1+ rangées,
  file = A1/A2 seulement, réintégration = 163. CACHE `sori-v46`.
  ⏳ Reste (proposé) : découpage mot-à-mot des phrases sur la carte.
- **v45 (bouton Quitter sur la révision)** : `leaveReview()` (saveSess + retour accueil, session gardée) ;
  bouton `✕ Quitter` dans `.rev-head`, exempté du cooldown (`.escbtn`). CACHE `sori-v45`.
- **v44 (introduction des nouvelles cartes par niveau — le plus simple/fréquent d'abord)** :
  `engine.pickNew` accepte un 4e param optionnel `rankOf(item)→number` ; tri = rank croissant, puis
  kit, puis id (rétro-compatible : sans rankOf, comportement inchangé). `app.js` fournit `newRank` :
  `LVL_RANK{A1:1…C1:5}*10 + (type==='phrase'?5:0)` → **A1 avant C1, mots avant phrases**, niveau
  inconnu = rang B1. Utilisé dans `buildQueue` ET `learnMoreQueue`. **Motivation (retour user)** : un
  débutant (A2) recevait des phrases de grammaire B1 (`theme b1::grammaire`) en désordre id —
  incompréhensibles (traduction de phrase entière sans décomposition, mots inconnus). Désormais on
  monte du bas. Vérifié : 100 premières nouvelles = 100 % A1, 0 phrase. CACHE `sori-v44`.
  ⚠️ Le réglage utilisateur `newPerDay` reste dans SON état (non modifiable par le code) — conseiller ~10-15.
  ⏳ Reste à discuter : rendre les PHRASES décomposables (breakdown mot-à-mot sur la carte, pas juste la
  traduction globale) — les items `phrase` n'ont pas de `gl` ; ce serait un chantier de contenu.
- **v43 (nav repensée : 3 onglets + accueil-lanceur)** : bottom-nav **Réviser · Exercices · Progrès**
  (au lieu de Réviser/Écoute/Voyage/Stats). `render()` route review→renderReview, exercices→
  **renderExercices** (nombres + simulations regroupés), progres→`renderStats` (défaut/accueil).
  **Dictionnaire** sorti dans une icône **🔍 de l'en-tête** (`wireDico`/`openDico`, overlay `.modal.wide`,
  accessible partout). **Accueil = lanceur** : `renderStats` commence par une carte « ▶ Réviser · N
  cartes » (N = dues + nouvelles restantes) + « 🎯 Évaluer mon niveau », PUIS countdown + métriques.
  `renderListen`/`renderTrip` conservés mais non routés (réactivables). CACHE `sori-v43`.
- **v42 (élagage + révision illimitée)** : retour user « l'app doit être utile ». **Ajouté** : bouton
  « ➕ Apprendre 10 nouvelles cartes » sur l'écran fin-de-session (`learnMoreQueue`) — introduit des
  cartes stage 0 À LA DEMANDE avec VRAIE progression (au-delà du plafond `newPerDay`), répétable →
  « réviser autant que je veux ». **Retiré** (code/modules gardés, réactivables) : entraînement libre
  (`bonusQueue` remplacé) ; boss fight (bouton fin-de-session) ; kit voyage / phrases isolées + drill
  (renderTrip → dico + simulations only) ; écoute passive (player) + compréhension QCM/dictée
  (renderListen → **nombres uniquement**). Onglets restants : Réviser · Écoute=nombres · Voyage=dico+
  simulations · Stats. CACHE `sori-v42`.
- **v41 (liste officielle AVANCÉ — COMPLÈTE)** : +588 mots officiels C1, deck 7409→7997. **La liste
  graduée officielle 국립국어원/TOPIK est couverte à ~100 %** (6640/6642). Distribution finale :
  A1 848 / A2 1462 / B1 2866 / B2 1957 / **C1 864**. Recette R22 terminée (débutant+interm.+avancé).
- **v40 (liste officielle INTERMÉDIAIRE)** : +2960 mots officiels B1/B2, deck 4449→7409. **Fix** :
  `merge_gloss.py` rendu agnostique du nombre de lots (glob au lieu de `NB=30` — sinon >30 lots = gloses tronquées silencieusement).
- **DÉPLOIEMENT = GitHub ACTIONS (plus le build legacy)** : le build Pages « legacy » (Jekyll) hangait
  sur ce repo (~140 Mo, 8000+ fichiers). On a basculé sur un **workflow Actions** :
  `.github/workflows/pages.yml` (checkout → `upload-pages-artifact path:docs` → `deploy-pages`), et
  `build_type` Pages = `workflow` (mis via `PUT /repos/.../pages -d '{"build_type":"workflow"}'`).
  Chaque push sur main déclenche le run « Deploy Pages ». **Piège** : l'étape `deploy-pages` renvoie
  souvent « Deployment failed, try again later » (bug flaky de l'action) → **re-lancer le run**
  (`POST /repos/.../actions/runs/<id>/rerun`), ça passe en 1-2 essais. NE créer qu'UN run à la fois
  (les runs concurrents se bloquent). `docs/.nojekyll` reste (hygiène). Le token PC a le scope `workflow`.
- **v39 (LISTE OFFICIELLE + recalibrage)** : intégration de la liste graduée officielle 국립국어원/TOPIK
  (source : `raw.githubusercontent.com/julienshim/combined_korean_vocabulary_list/master/results.tsv`,
  6642 mots, colonnes word/pos/hanja/nikl_level(초급/중급)/topik_level(A/B/C)). **Mapping officiel→CEFR**
  (on GARDE 5 bandes) : 초급+A=A1 ; 초급 autre & (∅+A)=A2 ; 중급+A/B/∅ & ∅+B=B1 ; 중급+C=B2 ; ∅+C=C1.
  **Recalibrage** : ~1946 de nos mots re-taggés sur leur niveau OFFICIEL (`EXTRA.cefr`). **Vague débutant** :
  +699 mots officiels A1/A2 manquants (workflow `sori-officiel-debutant` : l'IA produit fr/ex/exFr/note/conj,
  `kr`+`cefr` FIXES officiels), chaîne complète (merge_wave→gloss→audio→intégrité). Deck 3750→4449.
  Distribution : A1 848 / A2 1462 / B1 1172 / B2 691 / C1 276. **Reste ~2773 중급 (intermédiaire) + avancé
  à couvrir** (recette R22, par vagues). `cefr` provenance mixte : officiel (recalibré/vague) ou modèle.
- **v38** : examen `placement.js` repensé en **RAPPEL + auto-évaluation** (montre KR → Révéler → « Je
  savais »/« Je ne savais pas », ZÉRO hasard) au lieu du QCM (validable par élimination). `makeQuestion` retiré.
- **v37** : 1re version de `placement.js` (QCM adaptatif). Popin d'explication sur les tuiles de Stats (v36).
- **v32 (vague 7)** : **+617 items neufs** (deck 3133 → 3750), chaîne complète nourrie (recette R21).
  Domaines inédits (voyage, mode, argent, logement, politique, finance, environnement, 사자성어,
  onomatopées) + phrases. Distribution CEFR : **A1 480 / A2 1264 / B1 1244 / B2 603 / C1 159**.
- **v31 (vague 6)** : **+581 items neufs** (deck 2552 → 3133), chaîne complète nourrie (recette R21,
  `merge_wave.py` désormais agnostique du nombre de cellules). Ciblé B1/B2/C1 + phrases situationnelles.
- **v30 (vague 5)** : **+398 items neufs** (deck 2154 → 2552), ciblés par niveau, chaîne COMPLÈTE
  nourrie (data + trivia ex/exFr/note/conj + `cefr` + glose `gl` + MP3 mot + MP3 phrase). Recette
  **R21** (`merge_wave.py`).
- **v29** : **niveau CEFR sur tous les items** (`EXTRA[id].cefr`, recette R20 — estimation modèle) =
  fondation invisible pour l'estimation de niveau + le ciblage de contenu. **Stats dégamifiées** : XP
  total et niveau 급 retirés (tuiles + fin de session) au profit de « cartes maîtrisées » et « deck
  abordé » ; `ST.xp` continue en coulisse.
- **v28 (UX)** : Réglages sortis dans une **surcouche `openSettings()`** (roue ⚙️ du header), plus dans
  `renderStats()`. **Gamification en veille** : quêtes/badges (`SHOW_QUESTS`) et bilan de niveau
  (`SHOW_EXAM`) gardés en code mais non rendus (drapeaux en tête d'app.js, données préservées).
  Auto-sauvegarde cloud **à chaque fin de bloc** (throttle 5 min, `ST.lastCloudTs`). Restauration
  protégée par une confirmation **à minuteur** (`confirmRestore`).
  Ces compteurs bougent à chaque vague de contenu : la SOURCE DE VÉRITÉ est
  `window.SEED.meta.counts` (dans `docs/data.js`) — vérifie-la plutôt que de recopier ces
  nombres à l'aveugle.
- **Environnement local** : le repo vit dans `C:\Users\33785\dev\sori` — **hors OneDrive**,
  c'est voulu (voir piège P5). Ne le déplace jamais dans un dossier synchronisé.

---

## 2. Architecture détaillée

### 2.1 Les couches

```
┌───────────────────────────────────────────────────────────────────────┐
│ COUCHE 4 — ÉTAT (téléphone uniquement, JAMAIS dans le repo)           │
│   localStorage "sori-state-v1"  : progression complète (§3.4)         │
│   localStorage "sori-theme"     : thème choisi (themes.js, §3.6)      │
│   localStorage "sori-gh-token"  : jeton cloud (app.js, §3.6)          │
│   Cache Storage "sori-vNN"      : cache du service worker             │
│   Cache Storage "sori-audio-store" : audio hors-ligne « mode avion »  │
├───────────────────────────────────────────────────────────────────────┤
│ COUCHE 3 — CONTENU (dans docs/, poussé avec l'app)                    │
│   GÉNÉRÉ (jamais à la main) :                                         │
│     data.js  → window.SEED  (~2154 items) — tools/build_data.py       │
│     extra.js → window.EXTRA (~1774 trivia)— merge_extra.py/merge_pack │
│     audio/*.mp3 (mots + phrases -ex) → AUDIO/AUDIO_EX — make_audio.py  │
│   ÉDITÉ À LA MAIN (données pures, recettes dédiées) :                 │
│     events-data.js    → window.EVENTS_DATA  (R10)                     │
│     scenarios-data.js → window.SCENARIOS    (R13)                     │
├───────────────────────────────────────────────────────────────────────┤
│ COUCHE 2 — APPLICATION  docs/app.js                                   │
│   UI, exercices, XP/combo, TTS/MP3, son WebAudio (sfx), annulation    │
│   (UNDO), rapports 🐞, import/export, cloud backup + restore,         │
│   mode avion, intégration des modules.                                │
│   SEUL fichier autorisé à lire/écrire "sori-state-v1".                │
├───────────────────────────────────────────────────────────────────────┤
│ COUCHE 1b — MODULES AUTONOMES (le pattern contractuel, §2.3)          │
│   themes.js · events.js · search.js · exam.js · quests.js ·           │
│   player.js · scenarios.js · typing.js · numbers.js — table en §2.4   │
├───────────────────────────────────────────────────────────────────────┤
│ COUCHE 1 — MOTEUR PUR  docs/engine.js (~200 lignes)                   │
│   computeAnswerLegacy (GELÉ), computeAnswer étendu (ease adaptatif),  │
│   easeOf, isLeech, retention7, selectDue, pickNew, pickDistractors,   │
│   computeStreak, DEF_SET, STEP, EASE. Zéro DOM, zéro window, zéro     │
│   localStorage. Double environnement (root.ENGINE / module.exports).  │
│   Comportement CONTRACTUEL : tests/engine.test.mjs (20 tests, legacy) │
│   + tests/adaptive.test.mjs (17 tests, extension).                    │
└───────────────────────────────────────────────────────────────────────┘
```

### 2.2 Ordre de chargement (docs/index.html — NE PAS le changer)

```
<head>  : style.css → themes.css → themes.js     (thème posé AVANT le premier rendu)
<body>  : data.js → extra.js → audio/index.js → engine.js → events-data.js → events.js → search.js
          → scenarios-data.js → scenarios.js → typing.js → numbers.js → grammar-data.js → grammar.js
          → gramex.js → story-data.js → story-sens.js → story.js → conversation.js → backup.js
          → production-data.js → production.js → images-data.js → offline.js → images.js
          → progress.js → keyboard.js → first-recall.js → app.js
          → (script inline) enregistrement du service worker
```

Règles de cet ordre :
- `player`, `exam`, `quests`, `structure` et `placement` sont en réserve : non chargés depuis la v211 ;
- `themes.js` DOIT être dans `<head>`, après le `<meta name="theme-color">` et les `<link>` CSS
  (sinon flash de thème au chargement) ;
- chaque `*-data.js` se charge AVANT son moteur (`events-data.js` avant `events.js`, etc.) ;
- tous les modules et `engine.js` se chargent AVANT `app.js` (qui les consomme) ;
- `app.js` teste `if(window.SORI_X)` avant chaque intégration : un module manquant ne casse
  pas l'app — mais ne compte pas là-dessus pour désordonner les scripts.

### 2.3 LE PATTERN MODULE CONTRACTUEL — la convention du projet

Tout module de `docs/` (existant ou futur) respecte CE contrat. C'est ce qui permet à un
mainteneur de toucher un module sans risquer la progression :

1. **IIFE double environnement** :
   ```js
   (function(root){ "use strict";
     /* partie PURE : zéro DOM, zéro localStorage, RNG injectable */
     /* partie RENDU : renderXxx(container, opts) */
     var SORI_X = { renderXxx: renderXxx, pure: { ... } };
     if (typeof module !== "undefined" && module.exports) module.exports = SORI_X;
     else root.SORI_X = SORI_X;
   })(typeof self !== "undefined" ? self : this);
   ```
   (Exceptions historiques, navigateur seulement : `themes.js`, `player.js`, `scenarios.js` —
   même esprit, sans `module.exports`.)
2. **ZÉRO localStorage dans le module.** L'état ENTRE par `opts` (ex. `log`, `dismissed`,
   `history`, `state.qdone`) et SORT par des callbacks (`onClaim`, `onDismiss`, `onFinish`,
   `setBest`…) — c'est `app.js` qui persiste dans `ST` et appelle `save()`.
   Seule exception : `themes.js` et SA clé séparée `sori-theme` (jamais `sori-state-v1`).
3. **Intégration UNIQUEMENT dans app.js**, dans le render de l'onglet concerné, gardée par
   `if(window.SORI_X){...}`. Un module ne parle jamais à un autre module.
4. **CSS auto-injecté** une seule fois (`<style id="x-styles">`), classes préfixées
   (`.event-*`, `.quest-*`, `.exam-*`, `.search-*`), en n'utilisant QUE les variables `:root`
   de style.css (donc compatible avec les 4 thèmes sans rien faire).
5. **Tout texte passe par `esc(...)`** (copie locale dans chaque module — volontaire, zéro
   couplage).
6. **Données absentes = comportement neutre.** Tableau vide, champ manquant, type inconnu :
   le module ne rend rien ou ignore, sans crash.

### 2.4 La table des MODULES — qui expose quoi, qui l'appelle, ce qu'il a le droit de faire

| Fichier | API exposée | Appelé où dans app.js | Droits / interdits |
|---|---|---|---|
| `progress.js` | `SORI_PROGRESS.renderCards(container, opts)` + `pure.model / summarize / recentPace` | `renderStats()`, après les tuiles | Lecture seule des items, niveaux et relevés fournis ; aucun stockage ni effet sur la planification. Module facultatif, CSS préfixé `progress-`. Le relevé courant est persisté uniquement par `captureLevelSnapshot()` dans app.js. |
| `themes.js` (+`themes.css`) | `window.SORI_THEMES = { list, get(), set(id) }` | Chargé dans `<head>` (autonome). Le `<select id="theme">` de `renderStats()` appelle `SORI_THEMES.set(id)` | SEUL module autorisé à toucher localStorage, et UNIQUEMENT la clé `sori-theme`. Pose la classe `theme-*` sur `<html>`, met à jour `<meta name="theme-color">`. Valeur inconnue → défaut `seoul`. |
| `events-data.js` | `window.EVENTS_DATA = [...]` (données pures) | — | LE fichier à éditer pour gérer un événement (R10 / MAINTENANCE-EVENTS.md). Zéro logique dedans. |
| `events.js` | `SORI_EVENTS.renderCards(container, {today, log, dismissed, onDismiss})` + `pure.activeEvents / pure.eventProgress` | Haut de `renderStats()`. Masquage persisté par app.js dans `ST.evDismiss` via `onDismiss(id)` | Zéro localStorage. 0 événement actif ⇒ ne rend RIEN. Type inconnu ignoré sans crash. |
| `search.js` | `SORI_SEARCH.renderPanel(container, {items, extra, onSpeak})` + `pure.normFr / choseong / isChoseongQuery / buildIndex / search` | `renderTrip()` (« Mon dictionnaire ») | N'écrit AUCUN état (ni ST, ni localStorage). Audio délégué via `onSpeak(kr, id)`. Index construit une fois (contenu statique), `stage`/`theme` rafraîchis aux rendus suivants. |
| `exam.js` | `SORI_EXAM.renderCard(container, {items, extra, speak, history, onFinish, onExit, random})` + `pure.buildExam / summarize / gradeOf / availability` | `**EN RÉSERVE** (non chargé depuis v211 ; était dans `renderStats()`). Historique = `ST.exams` (lecture seule), résultat ajouté par app.js via `onFinish(r)` (qui pose la date et `save()`) | **ZÉRO effet sur la planification** — rien ne va vers engine.js, aucun stage/itv/due ne bouge. Zéro localStorage. RNG injectable (tests). Deck étudié < 20 questions possibles ⇒ bouton remplacé par un message. **Masqué depuis v28** (`SHOW_EXAM=false` en tête d'app.js — module chargé, `ST.exams` intact ; repasser à `true` pour réafficher). **3 PROFILS** choisis sur la carte (`beginner` 🌱 A1-A2 thèmes a2:: seulement, strates 5/5/2 ; `standard` 🎯 A2-B1 tout le deck, le bilan classique ; `advanced` 🔥 B1+ stage ≥ 3, thèmes b1/b2 pondérés ×2, distracteurs `conf` sans cadeau) — le profil n'est PAS dans l'API, il vit dans le module. **Chrono 10 min optionnel** : ne bloque JAMAIS l'examen, il CONSTATE le dépassement. **Champs ADDITIFS** sur le résultat : `profile` et `timeSec`/`overtime` (une entrée `ST.exams` sans `profile` compte comme `standard`). **Rétrocompat prouvée** : `buildExam(items, rnd)` (2 args) === `buildExam(items, rnd, "standard")`, même flux RNG. |
| `quests.js` | `SORI_QUESTS.renderCard(container, {today, log, state, onClaim, compact})` + `pure.dailyQuests / questProgress / claimable / badges` | 2 endroits (fin de session `renderReview()` `compact:true` ET `renderStats()` complet), **retirés d’app.js en v211** | **EN RÉSERVE** (non chargé, `ST.qdone` intact). Zéro localStorage. Réclamation → `onClaim(questId, bonusXp)` : app.js pose `ST.qdone.ids[id]=true` et crédite l'XP. **Ids de quêtes et de badges ÉTERNELS** (P11). Retour prévu SOUS FORME DE CÉLÉBRATION (animation/son), pas un bloc statique. |
| `player.js` | `SORI_PLAYER.renderCard(container, {tracks, rate, audioBase})`, `.stop()`, `pure.MODES / filterTracks` | **EN RÉSERVE** — non chargé depuis v211, branché nulle part (aucun appel `SORI_PLAYER` dans app.js) | Zéro localStorage, zéro écriture ST. UN SEUL élément `Audio` réutilisé (exigence Android/MediaSession). Utilitaires recopiés volontairement (zéro couplage). |
| `scenarios-data.js` | `window.SCENARIOS = [...]` (données pures, vérifiées par relecture native) | — | LE fichier à éditer pour un scénario (R13). Ids éternels (clés de `ST.scen`). |
| `scenarios.js` | `SORI_SCENARIOS.renderList(container, {speak, onAnswer, getBest, setBest})` | `renderTrip()`. Records persistés par app.js dans `ST.scen[id]` via `setBest` ; journalisation via `onAnswer(ok)` → `logAnswer(ok, "scenario")` | Zéro localStorage. Ne touche pas la planification (journal seulement). |
| `typing.js` | `SORI_TYPING.render(container, {item, speak, onReveal, onResult})` + `pure.normalize / judge` | Dispatch de `renderReview()` : stage 5, `type==="word"`, **opt-in** `ST.set.typing===true`, 50 % du temps. Révélation → `showTrivia` ; verdict → `onResult(ok)` → `afterAnswer(it, ok, hasTrivia, "type")` | Zéro localStorage. Saisie à l'IME coréen : normalize NFC + juge Levenshtein syllabique (exact/presque/espacement) ; en cas d'écart, l'UTILISATEUR tranche (faute de frappe IME vs vraie erreur). Jamais bloquant sans clavier coréen (lien « je ne peux pas taper » → auto-évaluation). Kind journalisé : `type`. |
| `numbers.js` | `SORI_NUMBERS.renderCard(container, {speak, onAnswer, random})` + `pure.sino / native / nativeCounter / price / time / date / quantity / makeExercise` | `renderListen()` (onglet Écoute) : `if(window.SORI_NUMBERS){ SORI_NUMBERS.renderCard($screen, { speak:(txt)=>ttsSpeak(txt), onAnswer:(ok)=>logAnswer(ok,"nombres") }); }` | **ZÉRO localStorage, zéro écriture ST.** Génère à l'infini des exercices prix/heures/dates/quantités (4 modes cochables). `speak` reçoit du **TEXTE BRUT** (les nombres aléatoires n'ont PAS de MP3 → `ttsSpeak`, PAS `speak(kr,id)`). Convertisseurs purs verrouillables (sino sans 일 initial, natif déterminant, 유월/시월…), RNG injectable, hors bornes ⇒ `""`. **ZÉRO effet planification** ; journalisé par app.js sous le kind `nombres`. |

### 2.5 Le flux de données complet

```
        MACHINE DE DEV (Windows)                            TÉLÉPHONE (Android)
┌──────────────────────────────────────────────┐
│ tools/snapshot.anki2 (figé, gitignoré)       │
│   +  table KIT (dans build_data.py)          │
│   +  tools/packs/*.json (packs durables) ◀── │ ── vague de contenu : workflow IA
│        │                                     │    → python tools/merge_pack.py (R11)
│        │ python tools/build_data.py          │      (écrit le pack, régénère, fusionne
│        │  (garde-fou d'ids INTÉGRÉ)          │       le trivia des nouveaux items)
│        ▼                                     │
│ docs/data.js  = window.SEED ─────────────────┼───┐
│                                              │   │
│ lot JSON de trivia (workflow IA)             │   │  git push origin main
│        │ python tools/merge_extra.py lot     │   │       │
│        ▼                                     │   │       ▼
│ docs/extra.js = window.EXTRA ────────────────┼───┼──▶ GitHub Pages (public)
│                                              │   │  https://mnafati-cloud.github.io/sori/
│ docs/data.js (TOUS les items)                │   │       │ SW network-first
│        │ python tools/make_audio.py          │   │       ▼
│        ▼                                     │   │ ┌────────────────────────────────┐
│ docs/audio/*.mp3 + audio/index.js ───────────┼───┘ │ app installée (PWA)            │
└──────────────────────────────────────────────┘     │ localStorage sori-state-v1     │
                                                     │   │ Stats → 📤 Exporter        │
                 analyse par Claude (R15/R16)        │   │ (partage vers OneDrive)    │
                        ▲                            │   │                            │
                        │                            │   │ auto-backup quotidien      │
              GitHub repo PRIVÉ sori-data ◀──────────┼───┘ (jeton sori-gh-token)      │
              exports/latest.json                    └────────────────────────────────┘
              exports/sori-export-AAAA-MM-JJ.json
```

### 2.6 Qui a le droit de toucher quoi

| Fichier | Modifiable ? | Comment |
|---|---|---|
| `docs/engine.js` | Oui, mais DANGER | `computeAnswerLegacy` : **JAMAIS** (gelé à vie). Le reste : recette **R6** (tests d'abord). |
| `docs/app.js` | Oui | Librement, sous les règles d'or (recettes R4, R5). Seul fichier à toucher `sori-state-v1`. |
| `docs/data.js` | **Jamais à la main** | Régénéré par `tools/build_data.py` (R1, R11). |
| `docs/extra.js` | Oui, avec précaution | Via `merge_extra.py`, `merge_pack.py` ou la recette **R2** (édition Python). |
| `docs/audio/*` | **Jamais à la main** | Uniquement via `tools/make_audio.py` (R3). |
| `docs/events-data.js` | Oui | Recette **R10** = `MAINTENANCE-EVENTS.md`. Ids éternels. |
| `docs/scenarios-data.js` | Oui, avec précaution | Recette **R13**. Ids éternels, contenu à faire vérifier. |
| `docs/events.js`, `search.js`, `exam.js`, `quests.js`, `player.js`, `scenarios.js`, `typing.js`, `numbers.js` | Oui, avec précaution | Respecter le pattern §2.3. Mettre à jour la page de test `docs/design/*-test.html` correspondante dans le même commit. Pour quests.js : recette **R12**. Ajouter/retirer un module : recette **R17**. |
| `docs/themes.js` + `docs/themes.css` | Oui | Recette **R14**. Ne jamais retirer/renommer un thème existant. |
| `docs/sw.js` | Bump seulement | `CACHE` +1 à chaque release ; `ASSETS` si fichier JS/CSS ajouté. Ne jamais revenir à du cache-first. Ne JAMAIS purger `"sori-audio-store"`. |
| `docs/index.html` | Rarement | Ne pas toucher l'ordre des `<script>` (§2.2). |
| `docs/style.css` | Oui | Librement (tout passe par les variables `:root`). Vérifier le rendu dans les 4 thèmes. |
| `docs/manifest.json` | Rarement | Additions seulement. |
| `docs/design/*` | Oui | Pages de test autonomes, non référencées par l'app (pas dans ASSETS). Les enrichir est encouragé. |
| `tools/*.py` | Oui | Outils de build, pas du code de prod. |
| `tools/packs/*.json` | **Additif seulement** | Ne JAMAIS retirer un item d'un pack déjà poussé (son id disparaîtrait du seed — le garde-fou du build refusera de toute façon). |
| `tests/*.mjs` | Oui | Toujours dans le MÊME commit que le changement d'engine.js qu'ils verrouillent. |
| `.gitignore` | **Ne jamais affaiblir** | Il protège les données personnelles. |
| `tools/snapshot.anki2` | **Ne jamais supprimer, ne jamais pousser** | Sans lui, `build_data.py` ne peut plus tourner. |

---

## 3. Contrats de données

**La règle qui chapeaute tout : ADDITIF SEULEMENT.**

| Interdit à jamais | Toujours permis |
|---|---|
| Renommer la clé `sori-state-v1` | Ajouter des champs à `ST.items[id]`, `ST.log[date]`, `ST.set`, aux items du seed, aux entrées EXTRA |
| Changer la sémantique de `s`, `i`, `d`, `e`, `ok`, `ko` | Ajouter des types d'exercices, des modes, des écrans, des modules |
| Réutiliser ou renuméroter un `id` (item, événement, quête, badge, scénario) | Ajouter du contenu avec des ids NOUVEAUX |
| Supprimer un champ qu'un vieil export contient | Déprécier un champ (le laisser mort, ne plus le lire) |
| Supprimer un item du seed déjà poussé | Marquer un item comme retiré (nouveau champ), sans le supprimer |

### 3.1 Un item du SEED (`docs/data.js`, `window.SEED.items[]`)

```json
{
  "id": "1763106836914",
  "fr": "Bonjour", "kr": "안녕하세요",
  "type": "word", "theme": "a2::expressions",
  "stage": 5, "itv": 90, "due": "2027-02-09",
  "enemy": false, "kit": true,
  "conf": ["1779706066159", "1779706066160"]
}
```

| Champ | Type | Obligatoire | Signification |
|---|---|---|---|
| `id` | string | oui | Identifiant ÉTERNEL. **Trois formats** : timestamp Anki (`"1763106836914"`) pour les items du snapshot ; `"kit-"` + 8 hex du SHA-1 du texte coréen pour les phrases de la table KIT ; `"pack-"` + 8 hex du SHA-1 du coréen pour les items des packs `tools/packs/`. Jamais réutilisé, jamais changé. |
| `fr` / `kr` | string | oui | Faces. `kr` peut contenir des parenthèses explicatives — retirées avant TTS/MP3. |
| `type` | `"word"` \| `"phrase"` | oui | Détermine les exercices (word bank réservé aux phrases, Écoute active réservée aux mots). |
| `theme` | string | oui | `"a2::famille"`, `"b1::travail"`, `"voyage::resto"`, `"divers"`… Distracteurs, regroupement kit, thèmes faibles du bilan. |
| `stage` | int 0-5 | oui | Position de DÉPART sur l'échelle. Écrasée par le delta local dès la première réponse. |
| `itv` | int (jours) | oui | Intervalle de départ. |
| `due` | `"AAAA-MM-JJ"` ou `null` | oui | Échéance de départ. `null` = jamais introduit (stage 0). |
| `enemy` | bool | oui | Item à ≥4 échecs Anki (leech historique). Boss fight + priorisation trivia. |
| `kit` | bool | non | Kit de survie voyage (54 phrases). |
| `conf` | array d'ids | non | Jusqu'à 6 « sosies » (calculés par build_data.py). Distracteurs prioritaires dès le stage 2. |

`window.SEED.meta` contient `generated`, `version`, `counts` — informatif, sert à valider un
rebuild (source de vérité du compte : `SEED.meta.counts`, ~2154 items à la v26).

### 3.2 Une entrée EXTRA (`docs/extra.js`, `window.EXTRA`)

Objet indexé par id d'item du seed (~1774 entrées à la v26) :

```json
"1763265164777": { "ex": "오늘은 바람이 아주 시원해요.", "exFr": "Aujourd'hui, le vent est très frais.",
                   "note": "≠ 시내 (centre-ville), 시다 (acide).", "conj": "시원해요 / 시원했어요",
                   "gl": ["aujourd'hui (오늘)", "le vent (sujet)", "très", "être frais (poli, 시원하다)"] }
```

| Champ | Règle |
|---|---|
| clé | DOIT être un id existant du seed. `merge_extra.py`/`merge_pack.py` rejettent les autres et s'auto-valident par assert. |
| `ex` | Phrase d'exemple KR, **≤ 70 caractères** (contrainte d'affichage, appliquée par les scripts). |
| `exFr` | Traduction de `ex`. |
| `note` | UNE ligne (piège, hanja, anti-confusion), ≤ 110 caractères. Affichée avec 💡. |
| `conj` | Conjugaisons — **affichée** dans l'encart trivia (préfixe 활용) depuis la v8. |
| `gl` | **Gloses mot-à-mot** (v27) : tableau FR aligné 1:1 avec `ex.split(espaces)`. Rempli par `merge_gloss.py` (recette R19). Alimente la traduction d'un mot au clic (réglage opt-in `wordgloss`). **Invariant CRITIQUE : `gl.length === ex.trim().split(/\s+/).length`** — app.js zippe mot↔glose par index ; sinon la fonctionnalité se désactive silencieusement pour cette entrée. |
| `cefr` | **Niveau CEFR** (v29) `A1`/`A2`/`B1`/`B2`/`C1` — **présent sur TOUS les items du deck** (les ~380 sans autre trivia ont une entrée EXTRA minimale `{"cefr":…}`). Rempli par `merge_levels.py` (recette R20). **Estimation par modèle** (workflow `sori-niveaux`, grille de fréquence + calibrage), PAS une liste officielle TOPIK — provenance à garder en tête pour toute « estimation de niveau ». Fondation de l'estimation adaptative et du ciblage de contenu. Distribution v32 : A1 480 · A2 1264 · B1 1244 · B2 603 · C1 159. |

Règle éditoriale : une entrée existante qui a déjà un `ex` n'est **jamais écrasée** (contenu
déjà vérifié) ; seuls `conj`, `gl` et `cefr` peuvent y être ajoutés.

### 3.3 L'index audio (`docs/audio/index.js`)

```js
window.AUDIO    = ["1763106836914", "kit-3f2a9b1c", "pack-a1b2c3d4", ...];   // MP3 de MOT   <id>.mp3
window.AUDIO_EX = ["1763265164777", ...];                                    // MP3 de PHRASE <id>-ex.mp3
```

Deux familles, même voix `ko-KR-SunHiNeural` :
- **AUDIO** — un MP3 par item du deck (`<id>.mp3`). 2154/2154 à la v27. `app.js` → `AUDIO_IDS` ;
  `speak(texte, id)` joue le MP3 si présent, sinon TTS du téléphone.
- **AUDIO_EX** (v27) — un MP3 par phrase d'exemple (`<id>-ex.mp3`), pour les ids ayant un `ex`.
  1628 à la v27. `app.js` → `AUDIO_EX_IDS` ; `speakEx(id, texte)` joue `<id>-ex.mp3`, sinon TTS.
  Alimente le bouton 🔊 de l'encart trivia (réglage opt-in `exaudio`).

Total audio ~61 Mo. La présence d'un id ⇒ le fichier existe et fait > 1 Ko. Fichier `index.js`
ENTIÈREMENT régénéré par `make_audio.py` — jamais à la main. Le bouton « Mode avion » télécharge
les DEUX familles dans le cache `sori-audio-store`.

### 3.4 L'état localStorage (clé `sori-state-v1`) — CONTRAT COMPLET

```json
{
  "v": 1,
  "items": { "1763106836914": { "s": 4, "i": 8, "d": "2026-07-10", "e": 2.25, "ok": 12, "ko": 3 } },
  "log": {
    "2026-07-03": {
      "ok": 25, "ko": 4, "n": 29, "listen": 10, "xp": 310,
      "ok1": 18, "ko1": 3, "so": 96, "sn": 104,
      "k": { "qcm2": { "o": 6, "x": 1, "t": 210, "c": 7 }, "rec5": { "o": 4, "x": 2, "t": 350, "c": 6 } }
    }
  },
  "intro": { "2026-07-03": 12 },
  "xp": 12480,
  "set": { "newPerDay": 12, "kitFirst": true, "rate": 0.9, "listenN": 10, "sessionMax": 120,
           "mute": false, "autoplay": true, "adaptive": false, "typing": false, "report": false,
           "voice": "Google 한국의" },
  "sess": { "d": "2026-07-03", "q": ["id1", "id2"], "p": 3, "pen": 15 },
  "scen": { "resto": 7 },
  "qdone": { "d": "2026-07-03", "ids": { "reponses30": true } },
  "exams": [ { "date": "2026-06-28", "profile": "standard", "score": 31, "total": 40, "pct": 78,
               "grade": "A2+ / B1 en approche", "timeSec": 420, "overtime": false,
               "sections": { "A": { "ok": 10, "n": 12, "pct": 83 } }, "weak": ["b1::travail"] } ],
  "evDismiss": { "seoul-2026": true },
  "reports": [ { "d": "2026-07-03T18:12:00.000Z",
                 "ctx": { "tab": "review", "carte": { "id": "1763106836914", "kr": "안녕하세요", "stage": 4 },
                          "pos": "3/29", "derniereReponse": { "id": "…", "kr": "…", "ok": false, "kind": "rec5" } },
                 "txt": "l'audio ne se lance pas sur cette carte" } ],
  "lastExport": "2026-06-28",
  "lastCloud": "2026-07-03"
}
```

| Champ | Signification | Précisions |
|---|---|---|
| `v` | version du schéma | Actuellement 1. `loadState()` accepte `v>=1`. Passer à 2 exigerait une vraie migration — hors périmètre, ne le fais pas. |
| `items[id]` | **delta** par item : `s` stage, `i` intervalle (jours), `d` due, `e` ease adaptative (float 2 déc., clampée [1.3, 3.0]), `ok`/`ko` compteurs | N'existe que pour les items déjà touchés. Chaque champ optionnel : `eff(id)` prend le delta s'il existe, sinon le seed. `e` absent ⇒ seed paresseux via `easeOf()` (ALGORITHM.md §3). Pattern **seed + delta** : le seed peut évoluer, le delta prime. |
| `log[date]` | journal quotidien | `ok`/`ko`/`n` : compteurs globaux · `listen` : réponses des exercices d'écoute (kinds `listen`+`dictee`) · `xp` : XP gagnée ce jour (réponses + bonus de quêtes) · `ok1`/`ko1` : réponses **comptées** (1re présentation espacée non anticipée — la mesure « propre » de rétention) · `so`/`sn` : sommes des intervalles legacy (`so`) vs adaptatif (`sn`) sur les succès comptés (le « shadow » de la phase 1, cf. R16) · `k` : télémétrie par type d'exercice. |
| `log[date].k[kind]` | `{o, x, t, c}` par exercice | `o`=réussites, `x`=échecs, `t`=somme des temps de réponse en **dixièmes de seconde**, `c`=réponses chronométrées. Kinds existants : `qcm1` (stage 0-1), `qcm2` (stage 2), `qcm3` (FR→KR), `build`, `rec4`, `rec5`, `recrev`, `ear` (mot à l'oreille, v212 ; compte aussi dans `listen`), `type` (saisie hangul), `listen`, `dictee`, `scenario`, `nombres` (entraîneur numbers.js). Champ absent ⇒ 0, jamais d'erreur. |
| `intro[date]` | nouvelles cartes introduites ce jour | Plafonne l'introduction à `set.newPerDay`. |
| `xp` | XP cumulée (entier) | Réponse juste : 10 + bonus combo (jusqu'à +20) ; réponse fausse : 2 ; quête réclamée : +30/50/80. Niveaux 급 par paliers (`XP_LEVELS` dans app.js) — plancher, jamais un plafond. |
| `set` | réglages, fusionnés avec `DEF_SET` au chargement | **Migration douce** : `Object.assign({}, DEF_SET, s.set)`. `DEF_SET` (engine.js) = `{newPerDay:12, kitFirst:true, rate:0.9, listenN:10, sessionMax:120, mute:false, autoplay:true, adaptive:false, typing:false, report:false}` — verrouillé par le test contractuel (P10). `voice` s'ajoute quand l'utilisateur choisit une voix TTS. `adaptive` = bascule phase 2 (R16) ; `typing` = saisie hangul au stage 5 (opt-in) ; `report` = affiche le bouton 🐞 de la topbar (opt-in Réglages ; `wireReport()` met `#report.hidden = ST.set.report !== true`). |
| `sess` | session Réviser en cours : `d` date, `q` file d'ids, `p` position, `pen` en-attente | Survit au kill de l'app par Android. Restaurée si même jour. `null` hors session. |
| `scen` | meilleurs scores des scénarios : `{scenarioId: répliquesDuPremierCoup}` | Clés = ids de `SCENARIOS` — éternels (P11). Sert au badge « Scénarios parfaits ». |
| `qdone` | quêtes réclamées AUJOURD'HUI : `{d: date, ids: {questId: true}}` | Réinitialisé quand `d` ≠ aujourd'hui. Clés = ids de quêtes (éternels, P11). |
| `exams` | historique des bilans de niveau (append-only) | Un objet `summarize()` + `date` par bilan. Ne jamais réécrire les entrées passées. Champs ADDITIFS depuis v20 : `profile` (`beginner`/`standard`/`advanced` ; absent ⇒ `standard`) et `timeSec`/`overtime` (chrono). Un vieux bilan sans ces champs reste valide. |
| `evDismiss` | événements masqués : `{eventId: true}` | PERMANENT — c'est pour ça qu'un id d'événement ne se recycle jamais (P11). |
| `reports` | feedbacks 🐞 de l'utilisateur (append, **cap 100**) | Apparu en v24. Chaque entrée = `{d: ISO, ctx:{tab, carte:{id,kr,stage}, pos, derniereReponse:{id,kr,ok,kind}}, txt}`. Écrit par app.js (`openReportModal`) quand `ST.set.report===true` ; le cap est appliqué par `slice(-99)` avant `push`. **Embarqué dans chaque sauvegarde cloud** → c'est le canal de feedback que Claude LIT en priorité (P12, R18). N'est JAMAIS auto-effacé — l'utilisateur ne les voit pas, seul un compteur s'affiche dans Stats. |
| `lastExport` | date du dernier export (manuel OU cloud) | Sert au secours fichier ; le bandeau de rappel de Stats se base désormais sur `lastCloud`. |
| `lastCloud` | date de la dernière sauvegarde cloud réussie | Affichage « dernière sauvegarde » + bandeau de rappel Stats (silencieux si < 7 j). |
| `lastCloudTs` | **v28** — timestamp ms de la dernière tentative d'auto-backup | Throttle de l'auto-sauvegarde **par bloc** : `autoCloudBackup()` ne repart que si `Date.now() - lastCloudTs > 5 min`. Champ additif racine (pas dans `set`) ; absent ⇒ traité comme 0. |

**Variables de SESSION (RAM seulement — JAMAIS persistées dans `sori-state-v1`).** À connaître
pour ne pas les confondre avec l'état :
- `LASTANS` (`{id, kr, ok, kind}`) : la dernière réponse notée, posée par `afterAnswer`. Sert
  UNIQUEMENT à remplir `ctx.derniereReponse` d'un rapport 🐞. Perdue au rechargement.
- `UNDO` : snapshot COMPLET d'un niveau (copie de `ST.items`, du `log` du jour, `xp`, combo,
  file de session) pris par `armUndo()` avant chaque réponse ; `undoLast()` le restaure puis le
  vide. **Annulation 1 seul niveau**, anti-clic-accidentel. Non persisté : rouvrir l'app = pas
  d'annulation disponible.
- `COOLDOWN` (via `armCooldown()`, classe CSS `cooldown` 450 ms) : verrou anti-misclic à
  l'apparition d'une carte (les boutons ignorent les taps pendant 450 ms). Pur affichage/timing.
- Le **son de feedback** (`sfx(ok)`) est du WebAudio synthétisé à la volée (aucun fichier),
  coupé si `ST.set.mute`. Rien à persister non plus.

### 3.5 L'export JSON et les sauvegardes cloud

**Diagnostic depuis v195.** Les échecs renvoyés par les requêtes portent
`step`, `code`, `status` (0 sans statut HTTP) et un message affichable. Les étapes
sont `check-latest`, `read-latest`, `write-latest`, `read-daily`, `write-daily`,
`restore` et `prepare`. `partial:true` signifie que le PUT de `latest.json` a
réussi mais que la lecture/écriture de l’archive du jour a échoué. Ne pas déduire
qu’aucune copie n’existe à partir d’un échec réseau : la réponse peut avoir été perdue.
Les échecs de sauvegarde, manuels ou automatiques, sont journalisés une seule fois
dans `state.errors` ; `src` contient `étape:code:statut`. Les corps d’erreur et
messages bruts d’exceptions ne sont jamais conservés. Un HTTP 409 demande une
nouvelle lecture/validation, sans remplacement aveugle de la SHA.

```json
{ "app": "sori", "v": 1, "exportedAt": "2026-07-03T18:12:00.000Z",
  "seedVersion": 1, "state": { ...copie intégrale de l'état localStorage... } }
```

**Depuis v165 : deux représentations du MÊME état.** Le JSON ci-dessus reste le format
de secours manuel et du localStorage (`state.v=1`). Le cloud utilise `v=2` à la RACINE de
l'enveloppe, avec `encoding: {codec: "sori-compact-v1", strings: [...]}` :

- `state.items[id]` devient `[masque, ...valeurs, champsInconnus?]`. Bits 0 à 10, ordre fixé
  à vie : `s,i,d,e,ok,ko,S,D,sk,lp,sus`. Un bit absent signifie champ ABSENT (pas une valeur
  par défaut) ; null/0/false et les décimales sont conservés. Les autres champs restent dans
  un objet final, sans filtrage. Aucun calcul ni arrondi des états FSRS.
- Dans chaque ligne `state.rlog`, seuls les indices 0/1/4 (date/id/kind) deviennent des
  indices entiers dans `encoding.strings`. Longueur 4/5/7 ou future, ordre, doublons,
  grade, elapsed, temps de réponse et minute sont conservés. Les autres sections de l'état,
  dont erreurs/rapports/reprise/session/réglages, sont embarquées intégralement.
- `SORI_BACKUP.unpack()` valide puis décompacte AVANT toute confirmation/restauration.
  Les exports v1 restent acceptés ; format inconnu/malformé ⇒ aucun remplacement local.
  `docs/backup.js` est chargé avant app.js et précaché par le SW.
- `latest.json` et le snapshot du jour reçoivent le même payload compact. `lastCloud` et
  `lastExport` ne sont marqués réussis qu'après les deux PUT. La garde v157 conserve ses
  seuils (100 Ko, moitié) sur les tailles UTF-8 des exports décompactés et minifiés ; un
  GET indisponible ou un cloud illisible bloque le contrôle automatique. La SHA contrôlée
  est celle du PUT, sans nouvelle lecture susceptible de contourner la garde.

**Lecture PC / fit / retour arrière.** `tools/backup_codec.py` est le miroir Python du codec.
`tools/fsrs_fit.py --fit <export>` l'utilise automatiquement ; décompacter chaque snapshot
v2 avant l'union historique des rlogs v1/v2. Ne pas supprimer de lignes ni dédupliquer
uniquement par date/id (plusieurs réponses le même jour sont légitimes).
Pour retrouver un fichier lisible par une ancienne version :
`python tools/backup_codec.py <export-cloud.json> --out <export-v1.json>` (fichiers hors du
repo public), ou exporter manuellement depuis l'app v165. **Avant un rollback vers v164 ou
plus ancien, conserver ce fichier v1** : ces versions ne savent pas restaurer directement
le cloud compact. Le localStorage n'a pas migré et reste lisible après rollback.

**Mesure de référence du 2026-10-05.** Export à `2026-10-05T05:14:49.806Z`, `lastCloud`
`2026-10-05`, SHA-256 source
`7702c1bbfc13d86f5367fb815771f8374884d4a588a3684249c2c5e8e030005b`.
672 194 → 427 113 octets, gain 245 081 ; marge sous 700×1024 : **289 687 octets**.
Égalité profonde du payload complet après sérialisation/round-trip JS et Python, puis
égalité des **1 623 séquences FSRS**, des ease et des régimes de notation du fitter.
L'export personnel de référence n'est pas commité ; les fixtures des tests sont synthétiques.

**Contrôle PWA reproductible.** La CI exécute `tools/backup_smoke.cjs` avec Chromium,
une fenêtre mobile 412×915 et le fuseau Asia/Seoul. Le serveur/navigateur tournent dans le
runner isolé ; état synthétique (8 000 entrées), jeton factice, API GitHub simulée : aucun
accès au vrai dépôt sori-data. Le test couvre réponses juste/fausse, rechargement, écrans
exposés, les deux PUT et le snapshot du jour, restauration avec le vrai minuteur, export
manuel v1 puis import FileReader, et refus d'écrasement après remise à zéro. Les captures
et `summary.json` sont joints à l'artefact Actions `sori-backup-browser`.

- **Sauvegarde cloud** (Stats → ☁️, + auto en fin de bloc, throttle 5 min) : le payload compact, poussé
  via l'API GitHub dans le repo **privé** `mnafati-cloud/sori-data` : `exports/latest.json`
  (écrasé) + `exports/sori-export-AAAA-MM-JJ.json` (un par jour). Jeton fine-grained (dépôt
  sori-data, permission Contents) stocké UNIQUEMENT sur le téléphone (`sori-gh-token`),
  jamais inclus dans un export. C'est le canal principal (voir R18). Lecture côté PC : recette **R15**.
- **Restauration cloud** (Stats → ↓ Restaurer, depuis v26) : `cloudRestore()` télécharge
  `exports/latest.json` du même repo, vérifie `app === "sori"`, demande confirmation (affiche la
  date de la sauvegarde) et **remplace** l'état local via `applyImportedState` (migration douce).
  Backup + restore = le cloud gère TOUT le cycle de vie de la progression, sans passer par un fichier.
- **Export/Import fichier = secours HORS-LIGNE** (repliés dans un `<details>` de Stats depuis v26) :
  - Export manuel (📤) : fichier `sori-export-AAAA-MM-JJ.json`, partagé vers OneDrive.
  - Import (📥) : vérifie `app === "sori"`, demande confirmation, **remplace** l'état local en le
    passant par la même migration douce que le chargement (`applyImportedState`) : un vieil export
    reste valide à vie.
- Ces fichiers sont des **données personnelles** : gitignorés (`sori-export-*.json`), jamais
  dans un repo public.

### 3.6 Les AUTRES clés de stockage du téléphone (à connaître pour ne pas les casser)

| Stockage | Clé | Écrite par | Contenu |
|---|---|---|---|
| localStorage | `sori-state-v1` | app.js UNIQUEMENT | La progression (§3.4). |
| localStorage | `sori-theme` | themes.js UNIQUEMENT | L'id du thème (`seoul`/`nuit`/`hanji`/`dansaekhwa`). Valeur inconnue ⇒ défaut. |
| localStorage | `sori-gh-token` | app.js (`setGhToken`) | Jeton GitHub fine-grained du cloud backup. JAMAIS exporté, JAMAIS loggé. |
| Cache Storage | `sori-vNN` | service worker | Cache réseau de l'app (purgé à chaque bump de CACHE). |
| Cache Storage | `sori-audio-store` | app.js (bouton « Mode avion ») | Les ~2154 MP3 (tout le deck) téléchargés pour le hors-ligne total. **Le SW ne doit JAMAIS le purger** (exclusion explicite dans `activate` — ne la retire pas). |

---

## 4. L'échelle de maîtrise et la planification

### 4.1 Les 6 stages et leurs exercices

| Stage | Nom | Exercice servi par `renderReview()` (kind journalisé) |
|---|---|---|
| 0 | nouveau | Aucun — pas encore introduit. L'introduction (via `pickNew`) pose `{s:1, i:0, d:aujourd'hui}`. |
| 1 | QCM facile | `exoQcmKr2Fr` (`qcm1`) : KR affiché (+🔊) → choisir le FR parmi 4. Distracteurs SANS les confusions. |
| 2 | QCM piégeux | `exoQcmKr2Fr` (`qcm2`) : idem, distracteurs `conf` (sosies) en premier. |
| 3 | production débutante | Phrase de ≥3 mots → `exoBuild` (`build`, word bank). Sinon → `exoQcmFr2Kr` (`qcm3`). |
| 4 | rappel indicé | `exoRecall(hinted=true)` (`rec4`) : FR + première syllabe → auto-évaluation. **40 %** du temps : `exoRecallRev` (`recrev`, KR→FR). |
| 5 | rappel pur | `exoRecall(hinted=false)` (`rec5`) : FR seul. Même rotation 40 % de `recrev`. Si `ST.set.typing` (opt-in Réglages) : 50 % des MOTS passent en **saisie hangul** (`type`, module typing.js). Mots bien connus : un `recrev` sur deux passe à l'oreille (`ear`, v212). |

### 4.2 Les règles de planification — legacy GELÉE + extension adaptative

**Constantes contractuelles** (verrouillées par les tests) :

```
STEP = {2:1, 3:2, 4:4, 5:8}      // intervalle (jours) EN ARRIVANT à ce stage
DEF_SET = { newPerDay:12, kitFirst:true, rate:0.9, listenN:10, sessionMax:120,
            mute:false, autoplay:true, adaptive:false, typing:false, report:false,
            exaudio:false, wordgloss:false }
```

**La planification LEGACY (`computeAnswerLegacy`, GELÉE À VIE — ne se modifie JAMAIS)** :
- Bonne réponse, `stage < 5` : `stage+1`, `itv = STEP[nouveau stage]` (repli 1 pour le stage 1),
  `due = aujourd'hui + itv`.
- Bonne réponse, `stage == 5` : stage reste 5, `itv = min(120, max(14, round(itv × 2.2)))`.
- Mauvaise réponse : `stage = max(1, stage − 2)`, `itv = 0`, `due = aujourd'hui`, et `app.js`
  re-pioche l'item 3 à 5 cartes plus loin dans la session.

**POURQUOI ces nombres (à défendre, pas à retoucher)** : STEP doublant = espacement expansif
d'acquisition ; ×2.2 = maintenance légèrement plus prudente que SM-2 (l'auto-évaluation est
indulgente) ; plancher 14 j = les 193 items du stage 5 ne noient pas la file ; plafond 120 j =
≥ ~3 passages/an, aligné sur l'horizon voyage ; échec = −2 stages (plancher 1) = redescendre
vers un exercice plus facile sans redevenir « nouveau » ; `itv=0` = re-testé le jour même.

**L'EXTENSION ADAPTATIVE (`computeAnswer(it, ok, today, adaptive)`)** — spec complète :
`ALGORITHM.md`. Résumé opérationnel :
- retourne `{s, i, d, e, counted, early, iLegacy, iAdaptive}` ;
- **`adaptive=false` (phase 1, l'état ACTUEL) : `s/i/d` = sortie legacy BIT-À-BIT** (verrouillé
  par le test « phase 1 » d'adaptive.test.mjs) ; `e` (ease par mot) et `counted` sont calculés
  et stockés quand même — c'est la phase « ombre » ;
- `adaptive=true` (phase 2, bascule utilisateur — R16) : paliers et croissance mis à l'échelle
  par l'ease `e` (gain +0.05 par succès compté, perte 0.244 atténuée si échec tardif, gel en
  re-vu de session et en révision anticipée type boss fight), crédit de retard, plancher
  stage 5 scalé. Le chemin d'ÉCHEC est inchangé (filet de sécurité) ;
- constantes dans `ENGINE.EASE`. **`EASE_LOSS` est DÉRIVÉ de `TARGET_RETENTION` (0.83) — ne
  jamais l'éditer à la main.** Réglage : `TARGET_RETENTION` seul, bornes [0.78, 0.88] (R16).

### 4.3 La file du jour (`buildQueue`)

1. Échues = items avec `stage ≥ 1` et `due ≤ aujourd'hui` (`selectDue`).
2. Nouvelles = jusqu'à `newPerDay − intro[aujourd'hui]` items de stage 0, ordonnés
   par niveau, mots avant phrases, puis par id croissant (`pickNew`, priorité kit
   désactivée depuis v182). Chacune posée à `{s:1, i:0, d:aujourd'hui}`.
3. Mélange, coupe à `sessionMax` (120). Le reste = PENDING (« Continuer (N en attente) »).

### 4.4 Ce qui compte pour la planification — et ce qui ne compte pas

| Mode | Planification ? | Journal ? | Détail |
|---|---|---|---|
| Réviser (file du jour) | **OUI** | oui (+XP) | Chaque réponse passe par `applyAnswer`. |
| Boss fight (⚔️, 20 ennemies les plus faibles) | **OUI**¹ | oui (+XP) | `BONUS=false`. ¹ En phase 2 adaptative, un succès trop anticipé (< 75 % de l'intervalle) devient un no-op de planification — c'est voulu (ALGORITHM.md). |
| Entraînement libre (10 items stage ≥ 2) | non | oui (sans XP) | `BONUS=true`. |
| Écoute active (10 mots stage ≥ 2, 1 sur 2 en dictée) | non | oui (`listen`/`dictee`) | |
| Écoute passive (player.js) | non | **non** | Aucun enregistrement. |
| Voyage (liste kit + drill) | non | non | |
| Dictionnaire (search.js) | non | non | |
| Scénarios (scenarios.js) | non | oui (`scenario`) + record `ST.scen` | |
| Bilan de niveau (exam.js) | **non, par contrat** | non (historique `ST.exams` seulement) | C'est un thermomètre, pas un exercice. |
| Quêtes (quests.js) | non | XP seulement (`log.xp`, `ST.xp`) | Réclamation via `onClaim`. |

---

## 5. Recettes pas-à-pas

> Toutes les commandes se lancent depuis `C:\Users\33785\dev\sori` (Git Bash : `cd /c/Users/33785/dev/sori`).
> Avant tout script Python qui affiche du coréen : `export PYTHONIOENCODING=utf-8` (Git Bash)
> ou `$env:PYTHONIOENCODING="utf-8"` (PowerShell). Voir piège P6.

### R1 — Ajouter du vocabulaire (nouveaux items dans le seed)

**Principe.** `docs/data.js` est entièrement régénéré par `tools/build_data.py` à partir de
`tools/snapshot.anki2` (figé) + la table `KIT` du script + les packs `tools/packs/*.json`.
Les ids sont stables (timestamp Anki, ou hash du texte coréen pour kit/packs), donc un rebuild
ne touche pas la progression. **Le garde-fou anti-perte d'ids est INTÉGRÉ au build** : il
abandonne (SystemExit) si un id existant disparaît. On n'ajoute JAMAIS un item en éditant
data.js à la main.

- [ ] 1. Vérifie que `tools/snapshot.anki2` existe (`ls tools/snapshot.anki2`). S'il manque : STOP,
      le rebuild est impossible (fichier gitignoré, présent uniquement sur cette machine).
- [ ] 2. Ouvre `tools/build_data.py` et mets à jour la constante `TODAY` (ligne ~16) à la date du
      jour. (Elle sert d'ancre aux échéances.)
- [ ] 3. **Cas A — nouvelle phrase du kit voyage** : ajoute un tuple à la table `KIT` :
      `("Encore un peu, s'il vous plaît.", "조금 더 주세요.", "resto"),`
      Sous-thèmes valides : `resto`, `transport`, `hotel`, `achats`, `urgence`, `communication`
      (clés de `TRIP_LABELS` dans app.js). **Ne retire JAMAIS une ligne déjà poussée.**
- [ ] 4. **Cas B — vocabulaire général (hors kit)** : passe par un PACK. Deux options :
      - une **vague de contenu** produite par un workflow IA → recette **R11** (merge_pack.py) ;
      - un **petit ajout manuel** → crée ou complète un fichier `tools/packs/pack-AAAA-MM-nom.json` :
        ```json
        [ {"fr": "le pourboire", "kr": "팁", "type": "word", "theme": "b1::resto"},
          {"fr": "…", "kr": "…", "type": "phrase", "theme": "voyage::resto", "kit": true} ]
        ```
        Règles : `type` ∈ {word, phrase} ; items dédupliqués par `kr` contre tout l'existant
        (un doublon est ignoré sans erreur) ; id généré = `pack-` + sha1(kr)[:8] ;
        **ne retire JAMAIS un item d'un pack déjà poussé**.
- [ ] 5. Lance le build : `python tools/build_data.py`. Il imprime `meta` (compteurs), le nombre
      d'items venus des packs, la couverture des confusions. Vérifie que le total a augmenté du
      nombre attendu, ni plus ni moins. **S'il ABANDONNE avec « ids disparaîtraient »** : tu as
      retiré du contenu quelque part (pack, ligne KIT) — remets-le, ne contourne JAMAIS le garde-fou.
- [ ] 6. (Double-vérification optionnelle mais recommandée avant commit) :
      ```bash
      python - <<'EOF'
      import io, json, subprocess
      old = subprocess.run(["git","show","HEAD:docs/data.js"], capture_output=True).stdout.decode("utf-8")
      new = io.open("docs/data.js", encoding="utf-8").read()
      def ids(raw):
          d = json.loads(raw[raw.index("{"):raw.rindex(";")])
          return {it["id"] for it in d["items"]}
      o, n = ids(old), ids(new)
      print("ids disparus :", sorted(o - n) or "AUCUN (OK)")
      print("ids nouveaux :", len(n - o))
      EOF
      ```
      Le résultat DOIT être `ids disparus : AUCUN (OK)`.
- [ ] 7. Génère l'audio des nouveaux items → recette **R3** (le script cible TOUT le deck et
      saute l'existant).
- [ ] 8. `node --test tests/` → tout vert.
- [ ] 9. Test local : une phrase kit apparaît dans l'onglet Voyage ; un mot stage 0 apparaîtra
      dans les nouvelles cartes du jour ; le dictionnaire (onglet Voyage, recherche) trouve les
      nouveaux items.
- [ ] 10. Release → recette **R7** (committer AUSSI le pack `tools/packs/*.json`).

### R2 — Ajouter ou modifier du trivia (`docs/extra.js`)

**Cas A — lot produit par un workflow IA** (format
`{"result":{"batches":[{"entries":[{"id","ex","exFr","note","conj"}]}]}}`) :

- [ ] 1. `python tools/merge_extra.py chemin/vers/lot.json`
- [ ] 2. Lis les STATS imprimées : `bad_id` doit être 0 (sinon le lot référence des ids
      inexistants — corrige le lot, pas le seed) ; `long_ex` = exemples > 70 caractères rejetés.
- [ ] 3. Le script s'auto-valide (assert). S'il plante : `git checkout -- docs/extra.js`, recommence.
- [ ] 4. Passe au point commun ci-dessous.

**Cas B — correction ponctuelle à la main.** `extra.js` est une seule longue ligne JSON :
ne l'édite pas dans un éditeur, passe par Python :

- [ ] 1. Adapte et exécute (l'id DOIT exister dans le seed ; `ex` ≤ 70 caractères) :
      ```bash
      python - <<'EOF'
      import io, json
      P = "docs/extra.js"
      raw = io.open(P, encoding="utf-8").read()
      extra = json.loads(raw[raw.index("{"):raw.rindex(";")])
      extra["1763106836914"] = {
          "ex":   "안녕하세요, 처음 뵙겠습니다.",
          "exFr": "Bonjour, enchanté (première rencontre).",
          "note": "Registre poli standard. Entre amis proches : 안녕.",
      }
      out = "// Contenu d'aide généré + enrichi (merge_extra/merge_pack) — ne pas éditer à la main\nwindow.EXTRA = "
      out += json.dumps(extra, ensure_ascii=False, separators=(",", ":")) + ";\n"
      io.open(P, "w", encoding="utf-8", newline="\n").write(out)
      print("OK,", len(extra), "entrées")
      EOF
      ```

**Point commun aux deux cas — validation obligatoire :**

- [ ] 2. Vérifie JSON + ids contre le seed :
      ```bash
      python - <<'EOF'
      import io, json
      raw = io.open("docs/data.js", encoding="utf-8").read()
      seed_ids = {it["id"] for it in json.loads(raw[raw.index("{"):raw.rindex(";")])["items"]}
      raw = io.open("docs/extra.js", encoding="utf-8").read()
      extra = json.loads(raw[raw.index("{"):raw.rindex(";")])
      bad = [k for k in extra if k not in seed_ids]
      longs = [k for k, v in extra.items() if len(v.get("ex","")) > 70]
      print("entrées :", len(extra), "| ids inconnus :", bad or "aucun", "| ex trop longs :", longs or "aucun")
      EOF
      ```
      `ids inconnus : aucun` est obligatoire. Sinon : `git checkout -- docs/extra.js`.
- [ ] 3. Test local : réponds à une carte qui a du trivia — l'encart (exemple + 활용 + 💡) doit
      s'afficher après la réponse, correctement encodé, avec le bouton « Continuer → ».
- [ ] 4. Release → **R7**.

### R2 bis — Corriger ou préciser la traduction d'une carte (`tools/gloses.json`)

- [ ] 1. Édite `tools/gloses.json` : `parMot` (clé = mot coréen) pour départager des mots à la traduction proche,
      `parId` (clé = id) pour corriger une seule carte. Français uniquement dans `parMot` : ce texte sert d'énoncé en
      production, ni hangul ni romanisation.
- [ ] 2. `node tools/apply_gloses.mjs`, puis `node tools/story_sens.mjs` si le mot figure dans l'Histoire.
- [ ] 3. `node --test tests/*.mjs` → vert, puis release **R7**.

### R3 — Étendre l'audio natif

**Principe.** `tools/make_audio.py` génère les MP3 (voix `ko-KR-SunHiNeural`, rate −15 %, via
edge-tts — réseau requis), puis régénère `docs/audio/index.js` (les DEUX manifestes `AUDIO` +
`AUDIO_EX`). Deux familles : **mots** `<id>.mp3` (tout le deck) et **phrases d'exemple**
`<id>-ex.mp3` (chaque `EXTRA[id].ex`). Il est **relançable** : il saute les MP3 déjà présents et
valides (> 1 Ko). Après un ajout de contenu (R1/R11), il ne génère donc QUE les nouveaux.
Options : `--words` (mots seuls), `--ex` (phrases seules), rien = les deux.

- [ ] 1. Une seule fois par machine : `pip install edge-tts`.
- [ ] 2. `export PYTHONIOENCODING=utf-8` puis `python tools/make_audio.py` (ou `--ex` après une
      vague de gloses/trivia qui n'a ajouté que des phrases).
- [ ] 3. Lis la sortie : `MP3 mots : X valides` / `MP3 phrase: Y valides` et `OK — tous les audios demandes sont presents.`
      En cas d'échecs réseau, le script fait 3 tentatives ; s'il sort en erreur avec des
      MANQUANTS, relance-le simplement (il reprend où il en était).
- [ ] 4. Contrôle la taille totale imprimée : ~13 Ko par item, ~28 Mo pour ~2154 items. Si la
      taille totale saute anormalement (> +20 % pour quelques items), demande avant de pousser.
- [ ] 5. Test local : onglet Voyage, tape 🔊 sur une NOUVELLE phrase — voix neurale féminine,
      pas le TTS du PC/téléphone.
- [ ] 6. `git status` : les nouveaux `.mp3` et `docs/audio/index.js` sont là, rien d'autre.
- [ ] 7. Release → **R7**. Les MP3 ne sont pas dans `ASSETS` du service worker — c'est normal :
      ils se mettent en cache à la première lecture, et l'utilisateur peut TOUT télécharger via
      le bouton « Mode avion » (cache `sori-audio-store`, jamais purgé par le SW).

### R4 — Changer un réglage par défaut

**Principe.** Les défauts vivent dans `DEF_SET` (docs/engine.js) et sont verrouillés par le
test « DEF_SET et STEP : valeurs contractuelles » (fin de tests/engine.test.mjs). Voir P10.

- [ ] 1. **Ajouter une NOUVELLE clé** (ex. `krScale: 1.0`) : ajoute-la dans `DEF_SET`
      (engine.js) **ET** dans le `assert.deepEqual` du test contractuel. MÊME commit.
      La migration douce la fera apparaître chez l'utilisateur avec sa valeur par défaut.
- [ ] 2. **Changer la valeur d'une clé existante** : même manœuvre (les deux fichiers), MAIS
      ça ne changera RIEN pour l'utilisateur actuel — ses réglages persistés priment.
      N'écris JAMAIS de code qui force une valeur par-dessus `ST.set`.
- [ ] 3. **Interdits** : renommer une clé, en supprimer une, changer son unité ou son sens.
- [ ] 4. Si le réglage a une UI : ajoute le contrôle dans **`openSettings()`** (app.js — la
      surcouche ⚙️, plus `renderStats()` depuis v28) sur le modèle des existants — `<label>` +
      handler `onchange` qui fait `ST.set.maClé = …; save();` (le handler doit interroger `set`,
      l'élément de la carte, pas le document).
- [ ] 5. `node --test tests/` → vert. Test local (Réglages fonctionne, la valeur persiste après
      rechargement). Release → **R7**.

### R5 — Ajouter un exercice

- [ ] 1. Écris la fonction `exoMonExo(it)` dans app.js, à côté des autres. Modèle obligatoire :
      construire une `card` avec `el(...)`, échapper TOUT texte avec `esc(...)`, jouer l'audio
      avec `speak(it.kr, it.id)` (jamais l'API TTS en direct), poser `EXO_T0` si tu veux le
      temps de réponse, et **terminer chaque chemin par exactement un appel**
      `afterAnswer(it, ok, showTrivia(card, it), "monkind")` — c'est lui qui journalise
      (planification, XP, télémétrie `k.monkind`), re-pioche les ratés et avance la file.
      Aucun `setTimeout(render)` à toi.
- [ ] 2. Choisis un `kind` NOUVEAU et stable (il devient une clé du journal `k` — additif,
      jamais renommé ensuite ; les quêtes peuvent s'y référer via `MEASURES` de quests.js).
- [ ] 3. Branche-le dans le dispatch de `renderReview()` (bloc `if(it.stage<=2) … else …`)
      avec une condition claire sur `it.stage` / `it.type`.
- [ ] 4. **Règle de design gravée** : chaque exercice doit avoir une variante muette — jamais
      impossible de répondre avec `ST.set.mute` actif.
- [ ] 5. Le CSS va dans style.css en réutilisant les variables `:root` — puis vérifie le rendu
      dans les 4 thèmes (Réglages → Style graphique).
- [ ] 6. Logique pure non triviale (tokenisation, comparaison…) → engine.js + un test, pas app.js.
- [ ] 7. `node --test tests/` → vert. Test local : provoque l'exercice (au besoin en forçant
      TEMPORAIREMENT la condition de dispatch), réponse bonne ET mauvaise. Release → **R7**.

### R6 — Modifier la planification (DANGER : procédure tests d'abord)

**La modification la plus risquée du projet.** Deux niveaux :

**NIVEAU 0 — `computeAnswerLegacy` : INTERDIT.** Cette fonction est gelée à vie (référence
phase 1, shadow, tests d'équivalence — ALGORITHM.md §2.3). La « modifier » = migration d'état
déguisée. Si on te le demande, la réponse est : on ajuste le chemin ADAPTATIF ou
`TARGET_RETENTION` (R16), jamais le legacy.

**NIVEAU 1 — le chemin adaptatif de `computeAnswer` / les constantes EASE** :

- [ ] 1. Écris D'ABORD le comportement cible dans `tests/adaptive.test.mjs` (et
      `tests/engine.test.mjs` si une constante contractuelle bouge).
- [ ] 2. `node --test tests/` → SEULS les tests que tu as modifiés échouent. Si un autre test
      tombe — en particulier « phase 1 (adaptive=false) : planification bit-à-bit legacy » —
      tu as mal évalué l'impact : STOP, `git checkout -- tests/`.
- [ ] 3. Modifie `docs/engine.js`. RIEN d'autre. Pas de changement de la forme du retour
      `{s,i,d,e,counted,early,iLegacy,iAdaptive}`.
      Rappel : `EASE_LOSS` est DÉRIVÉ de `TARGET_RETENTION` — ne l'édite jamais directement.
- [ ] 4. `node --test tests/` → 100 % vert (37 tests).
- [ ] 5. Contrôle de bon sens — simule la vie d'un item sans jamais échouer :
      ```bash
      node -e "
      const E = require('./docs/engine.js');
      let it = {stage:0, itv:0, due:null, ok:0, ko:0}, t = '2026-07-03';
      for (let k = 0; k < 12; k++) {
        const r = E.computeAnswer(it, true, t, true);
        console.log('stage', r.s, ' itv', r.i, ' due', r.d, ' e', r.e);
        it = {stage: r.s, itv: r.i, due: r.d, ok: k+1, ko: 0, e: r.e}; t = r.d;
      }"
      ```
      Intervalles croissants, plafonnés à 120, `e` dans [1.3, 3.0], aucun NaN.
- [ ] 6. Vérifie que la SÉMANTIQUE n'a pas bougé : `s` entier 0-5, `i` jours, `d` date ISO,
      `e` float 2 décimales. Sinon c'est une migration d'état — **abandonne**.
- [ ] 7. Mesure l'effet sur la charge (les `due` existants ne changent pas, les prochains
      intervalles oui) et décris l'effet attendu dans le message de commit.
- [ ] 8. Release → **R7**.

### R7 — Déployer (release)

- [ ] 1. `node --test tests/` → tout vert (37 tests minimum : 20 + 17). Rouge = STOP.
- [ ] 2. Syntaxe (ce que la CI fera) : `for f in docs/*.js docs/audio/index.js; do node --check "$f" || break; done` — aucune erreur.
- [ ] 3. Bump le cache : dans `docs/sw.js`, incrémente `const CACHE` de 1 (ex. `"sori-v18"` → `"sori-v19"`).
      Fichier JS/CSS AJOUTÉ dans `docs/` (hors `.mp3` et `design/`) : ajoute-le aussi à `ASSETS`.
      Ne touche NI à la stratégie network-first NI à l'exclusion `"sori-audio-store"`.
- [ ] 4. Test local complet :
      ```bash
      python -m http.server 8123 --directory docs
      ```
      Ouvre http://localhost:8123 (si le contenu semble périmé : piège P9) et déroule :
      - **Réviser** : une carte (bonne + mauvaise réponse), l'encart trivia + « Continuer → » ;
      - **Écoute** : la carte « Écoute passive » s'affiche, une série d'écoute active tourne ;
      - **Voyage** : recherche dans « Mon dictionnaire », un scénario se lance, 🔊 sur une
        phrase du kit (voix neurale) ;
      - **Stats** : quêtes + badges affichés, carte « Bilan de niveau » présente, événement
        actif visible (s'il y en a un aujourd'hui), Réglages OK, un Export part.
      Aucune erreur dans la console (F12).
      **Sauvegarde : environnement local sans navigateur.** Pour un changement limité à la
      sauvegarde, utiliser une branche de validation distincte de `main` et attendre le job
      CI « PWA Chromium (sauvegarde et restauration) » vert ; relire ses captures et son
      résumé. Cette branche de test peut être poussée avant le contrôle visuel. Aucun merge
      sur `main` ni déploiement avant la réussite de ce contrôle et des tests/syntaxe.
- [ ] 5. Contrôle du staging : `git status`, relu ligne par ligne. INTERDITS : `*.anki2`,
      `sori-export-*.json`, fichiers hors sujet. Puis `git add <fichiers précis>` (jamais
      `git add -A` sans avoir lu le status), `git commit -m "..."` (quoi + pourquoi + effet
      utilisateur).
- [ ] 6. Push : `git push origin main`. Si ça bloque (session non interactive), méthode token :
      ```bash
      TOKEN=$(printf 'protocol=https\nhost=github.com\n' | git credential fill | sed -n 's/^password=//p')
      B64=$(printf 'x-access-token:%s' "$TOKEN" | base64 -w0)
      git -c http.extraHeader="Authorization: Basic $B64" push origin main
      ```
      Ne jamais afficher le token, ne jamais l'écrire dans un fichier.
- [ ] 7. Vérification post-déploiement → recette **R8**.

### R8 — Vérifier après déploiement

- [ ] 1. CI : la GitHub Action « CI » du push doit être verte — elle fait `node --test` PUIS
      `node --check` sur tous les JS (https://github.com/mnafati-cloud/sori/actions).
      Rouge = recette **R9** immédiatement.
- [ ] 2. Attends 1 à 2 minutes (build GitHub Pages), puis :
      ```bash
      curl -s https://mnafati-cloud.github.io/sori/sw.js | grep CACHE
      ```
      Tu dois voir la NOUVELLE version. Si l'ancienne s'affiche : attends une minute et
      réessaie — ne relance pas de push.
- [ ] 3. Si data.js / extra.js touchés :
      `curl -s https://mnafati-cloud.github.io/sori/data.js | head -c 300`
- [ ] 4. Sur le téléphone : ouvrir simplement l'app (SW network-first = mise à jour auto).
      Fermer/rouvrir une fois si besoin. **Ne JAMAIS « Effacer les données du site »** (P1).
- [ ] 5. Contrôle fonctionnel : une carte de Réviser + le compteur du jour. C'est suffisant.

### R9 — Restaurer si tout casse

**Rappel : le repo est SANS ÉTAT.** La progression est dans le téléphone (+ copies : OneDrive,
cloud sori-data) et n'est pas affectée par un déploiement cassé. Un revert git suffit TOUJOURS.

- [ ] 1. Identifie le commit fautif : `git log --oneline -10`.
- [ ] 2. `git revert <sha_fautif> --no-edit` (PAS de reset --hard sur du poussé, PAS de force
      push). Plusieurs commits fautifs : un revert par commit, du plus récent au plus ancien.
- [ ] 3. Le revert a probablement remis l'ANCIEN `CACHE` dans sw.js : donne-lui une version
      ENCORE JAMAIS UTILISÉE (si v18 était cassée et le revert remet v17 : mets v19).
      `git add docs/sw.js && git commit --amend --no-edit`.
- [ ] 4. `node --test tests/` → vert, puis push (méthode de R7 étape 6).
- [ ] 5. Vérifie la prod (R8, étapes 2 et 4).
- [ ] 6. Progression du téléphone perdue/corrompue (cas extrême) : restauration par
      Stats → 📥 Importer, depuis (au choix) le dernier export OneDrive de l'utilisateur, ou
      `exports/latest.json` du repo privé sori-data (récupération : R15 — télécharger, puis
      transférer le fichier au téléphone).

### R10 — Gérer les événements (countdown, bannière, défi)

**→ Recette complète dans `MAINTENANCE-EVENTS.md`** (le fichier dédié, à la racine). Résumé :
- UN SEUL fichier à éditer : `docs/events-data.js` (données pures). Le moteur `events.js` et
  app.js ne bougent pas.
- 3 types : `countdown` (cible = `to`, jalons), `message`, `challenge` (goal : exactement une
  clé parmi reviews/ok/listen/days, lue dans `ST.log` sur `[from, to)`).
- Visibilité : `from <= aujourd'hui < to` (`to` EXCLU).
- **id unique et jamais réutilisé** (clé de `ST.evDismiss` — P11).
- Validation : page de test `docs/design/events-test.html` (« TOUT VERT »), puis release R7.

### R11 — Ajouter une VAGUE DE CONTENU (workflow → pack → audio → release)

**Principe.** Une vague = un lot d'items vérifiés (produits par un workflow IA + relecture
native) intégrés en une passe : pack durable + seed régénéré + trivia fusionné + MP3. Le tout
orchestré par `tools/merge_pack.py`. Les packs sont DURABLES : fusionnés à chaque régénération
future du seed, ids stables `pack-<sha1(kr)[:8]>`.

- [ ] 1. Entrée attendue : un fichier JSON de workflow au format
      `{"result":{"lots":[{"items":[{"fr","kr","type","theme","ex"?,"exFr"?,"conj"?,"note"?}]}]}}`.
      Contraintes qualité : `type` ∈ {word, phrase} ; `theme` au format `niveau::sujet` ;
      `ex` ≤ 70 caractères (sinon ignoré) ; `note` ≤ 110 (sinon ignorée).
- [ ] 2. `export PYTHONIOENCODING=utf-8`, et mets à jour `TODAY` dans `tools/build_data.py`.
- [ ] 3. Lance l'intégration (choisis un nom de pack daté, ex. `pack-2026-08-vague3`) :
      ```bash
      python tools/merge_pack.py chemin/vers/workflow_output.json pack-2026-08-vague3
      ```
      Le script : (1) écrit `tools/packs/pack-2026-08-vague3.json` (dédupliqué par `kr` contre
      tout l'existant — les doublons sont listés « ignores », c'est NORMAL) ; (2) relance
      `build_data.py` (garde-fou d'ids inclus — abandon si un id disparaîtrait) ; (3) vérifie
      que chaque item du pack est présent après regen ; (4) fusionne le trivia des NOUVEAUX
      items dans `docs/extra.js` (jamais d'écrasement d'entrées existantes).
- [ ] 4. Lis la sortie : `pack: N items ecrits`, les compteurs `meta`, `trivia: +N entrees`,
      `items total: N`. Le total doit augmenter exactement du nombre d'items écrits au pack.
      Si « ABANDON » : rien n'a été poussé, lis le message, corrige le lot — jamais le garde-fou.
- [ ] 5. Audio des nouveaux items : `python tools/make_audio.py` → recette **R3** étapes 3-6
      (il ne génère que les manquants ; vérifie `OK — tous les audios sont presents.`).
- [ ] 6. Validation extra.js : le check de **R2.2** (`ids inconnus : aucun`).
- [ ] 7. `node --test tests/` → vert ; `node --check` sur data.js/extra.js/audio/index.js.
- [ ] 8. Test local : recherche un des nouveaux mots dans « Mon dictionnaire » (onglet Voyage),
      écoute son MP3, vérifie son trivia.
- [ ] 9. Release → **R7**. À committer : `tools/packs/<pack>.json`, `docs/data.js`,
      `docs/extra.js`, les nouveaux `docs/audio/*.mp3`, `docs/audio/index.js`, `docs/sw.js`
      (bump). RIEN d'autre.

### R12 — Ajouter une quête du jour ou un badge (`docs/quests.js`)

**Principe.** Les 3 quêtes du jour sont choisies DÉTERMINISTIQUEMENT (hash de la date) dans
`POOL` : 1 par palier {facile, moyen, ambitieux} — rien n'est stocké côté sélection. Les badges
sont CALCULÉS à chaque rendu, jamais stockés. La seule persistance : `ST.qdone`
(réclamées aujourd'hui) et l'XP créditée — via `onClaim`, côté app.js.

- [ ] 1. **IDS ÉTERNELS (P11)** : choisis un id NEUF, jamais vu dans l'historique git de
      quests.js. Vérifie : `git log -p --all -- docs/quests.js | grep '"mon-id"'` → rien.
      Un id de quête réclamée aujourd'hui vit dans `ST.qdone.ids` ; un id recyclé hériterait
      d'un état étranger.
- [ ] 2. **Nouvelle quête** : ajoute un objet `{id, emoji, label, measure, target}` dans UN des
      trois tableaux de `POOL`. `measure` doit exister dans `MEASURES` (mesures actuelles :
      `n`, `listen`, `xp`, `build_ok`, `qcm2_ok`, `rec5_ok`, `dictee_ok`, `scenario`).
      Mesure inexistante ⇒ progression toujours 0 (pas de crash, mais quête morte).
      Nouvelle mesure = une fonction PURE qui lit UNIQUEMENT `ST.log[today]` (champ absent ⇒ 0).
      Le bonus XP est fixé par PALIER (`TIER_BONUS` : 30/50/80) — pas par quête.
      Note : modifier la composition d'un tableau de POOL change quelles quêtes tombent quel
      jour (hash % longueur) — sans conséquence (aucune sélection n'est stockée).
- [ ] 3. **Nouveau badge** : ajoute une ligne `B("mon-id", "🏵️", "Label court", "Condition
      lisible", <condition bool>, "détail")` dans `badges()`. La condition se calcule depuis
      `state` (fourni par app.js). S'il te faut une donnée nouvelle : ajoute-la ADDITIVEMENT à
      `itemsSummary` (ou `state`) dans le bloc `SORI_QUESTS.renderCard` de `renderStats()`
      d'app.js. Un badge ne se retire jamais ; il peut redevenir « non acquis » si la condition
      n'est plus remplie (c'est accepté : rien n'est stocké).
- [ ] 4. La quête/le badge doit être un **PLANCHER, jamais un plafond** : rien ne se bloque,
      la progression continue de s'afficher au-delà de 100 % (« 37/20 ✨ »).
- [ ] 5. Mets à jour la page de test `docs/design/quests-test.html` (un check pour le nouvel
      élément) dans le même commit.
- [ ] 6. `node --check docs/quests.js` ; `node --test tests/` (la partie pure de quests.js est
      chargeable sous Node si tu veux ajouter des tests).
- [ ] 7. Test local : Stats → la quête/le badge s'affiche ; fin de session → le mode compact
      montre les 3 quêtes ; réclame une quête finie → +XP, bouton disparaît, pas de double
      réclamation après re-rendu.
- [ ] 8. Release → **R7**.

### R13 — Ajouter un scénario de simulation (`docs/scenarios-data.js`)

**Principe.** Un scénario = un dialogue à choix, données pures dans `window.SCENARIOS`,
joué par `scenarios.js`. Structure :

```js
{ id: "pharmacie",            // ÉTERNEL (clé du record ST.scen) — jamais réutilisé
  emoji: "💊", title: "À la pharmacie",
  intro: "Contexte en français…",
  steps: [
    { npc: "어디가 아프세요?", npcFr: "Où avez-vous mal ?",
      tip: "Optionnel : note culturelle affichée après la bonne réponse.",
      choices: [
        { kr: "머리가 아파요.", fr: "J'ai mal à la tête.", ok: true,  why: "Pourquoi c'est juste." },
        { kr: "머리를 사요.",   fr: "J'achète une tête.",   ok: false, why: "Pourquoi c'est un piège." }
      ] }
  ] }
```

- [ ] 1. **Contenu vérifié d'abord** : le coréen des répliques doit être validé (relecture
      native ou source fiable) AVANT intégration — c'est la règle historique de ce fichier.
- [ ] 2. **Chaque step a EXACTEMENT UN choix `ok:true`** et chaque choix (bon ou piège) a un
      `why` instructif. 2 à 4 choix par step.
- [ ] 3. `id` neuf et éternel (P11 ; `git log -p --all -- docs/scenarios-data.js | grep '"mon-id"'`
      → rien). **N'agrandis pas les `steps` d'un scénario existant déjà poussé** : le record
      `ST.scen[id]` et le badge « Scénarios parfaits » comparent au nombre de répliques —
      préfère un NOUVEAU scénario.
- [ ] 4. Le fichier est une seule longue ligne JSON après `window.SCENARIOS = ` : édite-le par
      Python (même technique que R2 Cas B, en gardant le commentaire d'en-tête), ou très
      soigneusement — puis :
      `node --check docs/scenarios-data.js` ET
      `node -e "const w={};new Function('window',require('fs').readFileSync('docs/scenarios-data.js','utf8'))(w);const s=w.SCENARIOS;console.log(s.length,'scénarios');s.forEach(sc=>sc.steps.forEach((st,i)=>{const n=st.choices.filter(c=>c.ok).length;if(n!==1)throw sc.id+' step '+i+' : '+n+' bonnes réponses';}));console.log('1 seul ok par step : OK')"`
- [ ] 5. Test local : onglet Voyage → la simulation apparaît avec son compteur de répliques →
      joue-la EN ENTIER (bonne et mauvaise réponse au moins une fois) → l'écran de fin affiche
      le score, « Rejouer » et « Retour » fonctionnent, le record s'enregistre (revisite la liste).
- [ ] 6. L'audio des répliques passe par le TTS (`ttsSpeak`), pas par des MP3 : rien à générer.
- [ ] 7. Release → **R7**.

### R14 — Ajouter un thème graphique (`docs/themes.css` + `docs/themes.js`)

**Principe.** Un thème = une classe `.theme-<id>` posée sur `<html>` qui surcharge les
variables `:root` de style.css (`--bg --panel --panel2 --line --txt --dim --acc --acc2 --ok
--ko --warn --r` + `--glow --grad`), plus une entrée dans le tableau `THEMES` de themes.js.
Stockage : clé localStorage `sori-theme` (SÉPARÉE de la progression). Sans JS/classe, l'app
garde le `:root` de style.css — jamais de page cassée.

- [ ] 1. Dans `themes.css` : copie un bloc thème existant (le plus proche visuellement) et
      renomme en `.theme-monid`. Surcharge les variables, puis les couleurs codées en dur
      listées en tête de fichier (`.opts button.good/.bad/:active`, `.btn.ok/.ko`, texte des
      `.chip`) — à spécificité minimale, comme les blocs existants.
- [ ] 2. Dans `themes.js` : ajoute `{id:"monid", label:"Mon thème", cls:"theme-monid",
      color:"#rrggbb"}` au tableau `THEMES` (`color` = couleur de la barre système,
      `<meta name="theme-color">`). MÊME commit que le CSS.
- [ ] 3. **Ne retire et ne renomme JAMAIS un thème existant** : la valeur stockée retomberait
      silencieusement sur le défaut (pas de crash, mais préférence utilisateur perdue).
      Le défaut reste `seoul` sauf décision explicite de l'utilisateur.
- [ ] 4. Contraste : texte normal ≥ 4.5:1 sur `--bg` et `--panel` (vérifie au moins --txt/--dim
      et les boutons good/bad). `color-scheme` correct (dark/light).
- [ ] 5. Test : `docs/design/theme-test.html` (page de comparaison), puis l'app → Réglages →
      Style graphique → sélectionne le nouveau thème → parcours les 4 onglets + une carte
      répondue (options good/bad lisibles) + les cartes des modules (quêtes, bilan, recherche).
      Recharge la page : le thème persiste, zéro flash au chargement.
- [ ] 6. `node --check docs/themes.js`. themes.css/themes.js sont déjà dans `ASSETS` du SW —
      rien à y ajouter, mais bump `CACHE` comme toujours. Release → **R7**.

### R15 — Lire et analyser les sauvegardes cloud (repo privé sori-data)

**Principe.** L'app pousse chaque jour un export JSON complet (§3.5) dans le repo GitHub
**privé** `mnafati-cloud/sori-data` : `exports/latest.json` (toujours le plus récent) et
`exports/sori-export-AAAA-MM-JJ.json` (un par jour de session). C'est LA source pour analyser
la progression sans rien demander au téléphone (items à fort `ko`, distribution des ease,
rétention, critères de la phase 2 — R16).

- [ ] 1. Récupère un token GitHub côté PC (Git Credential Manager, comme pour le push) et
      télécharge **HORS du repo** (jamais dans `dev/sori` — même gitignoré, on ne joue pas) :
      ```bash
      cd /c/Users/33785/dev/sori
      TOKEN=$(printf 'protocol=https\nhost=github.com\n' | git credential fill | sed -n 's/^password=//p')
      B64=$(printf 'x-access-token:%s' "$TOKEN" | base64 -w0)
      curl -s -H "Authorization: Basic $B64" -H "Accept: application/vnd.github.raw" \
        "https://api.github.com/repos/mnafati-cloud/sori-data/contents/exports/latest.json" \
        -o "$TEMP/sori-latest.json"
      python -c "import json,io,os; d=json.load(io.open(os.environ['TEMP']+'/sori-latest.json',encoding='utf-8')); print(d['exportedAt'], len(d['state']['items']), 'items touches')"
      ```
      Ne JAMAIS afficher `$TOKEN`. Si la réponse est du JSON avec un champ `content` (pas le
      brut) : c'est l'API sans l'en-tête raw — décode `content` en base64.
- [ ] 2. Un export daté précis : remplace `latest.json` par `sori-export-AAAA-MM-JJ.json`.
      Lister ce qui existe :
      `curl -s -H "Authorization: Basic $B64" "https://api.github.com/repos/mnafati-cloud/sori-data/contents/exports" | python -c "import json,sys;[print(x['name']) for x in json.load(sys.stdin)]"`
- [ ] 3. Analyses types (sur `d['state']`) : items à retravailler = tri par `ko` décroissant de
      `state.items` ; rétention propre = Σ`ok1`/(Σ`ok1`+Σ`ko1`) du `log` sur la fenêtre voulue ;
      shadow phase 1 = Σ`sn`/Σ`so` ; distribution des `e` ; jours actifs, XP, etc. (§3.4 donne
      tous les champs).
- [ ] 4. **Hygiène données personnelles** : le fichier reste dans `$TEMP`, il est SUPPRIMÉ après
      analyse (`rm "$TEMP/sori-latest.json"`), il ne se colle jamais en entier dans un commit,
      un ticket ou un fichier du repo. Les conclusions (agrégats, listes de mots) oui ; l'état
      brut, non.
- [ ] 5. Si l'API répond 404/403 : le token PC n'a pas accès au repo privé — demande à
      l'utilisateur (ne crée PAS de nouveau token toi-même, ne touche pas à celui du téléphone).

### R16 — Phase 2 de l'algorithme adaptatif (bascule, vérification, rollback)

**Contexte.** Depuis la v9, l'app est en **phase 1 « ombre »** (ALGORITHM.md §7) :
`ST.set.adaptive=false` (défaut), la planification est BIT-À-BIT le legacy (verrouillé par
test), mais chaque réponse accumule `e` (ease par mot), `ok1/ko1` (rétention propre) et
`so/sn` (intervalles legacy vs adaptatif — le « shadow »). La phase 2 est une BASCULE
UTILISATEUR, pas une release.

- [ ] 1. **Critères de passage** (à vérifier sur un export réel — R15) :
      - ≥ 300 révisions comptées (Σ `ok1`+`ko1` du journal) ;
      - distribution des `e` cohérente : les 79 ennemies majoritairement < 1.9, écart-type
        global > 0.2 (sinon l'adaptativité n'apporte rien), < 15 % au plancher hors leeches ;
      - projection de charge Σ`sn`/Σ`so` ∈ [0.85, 1.15] (l'adaptatif ne fait pas exploser la pile) ;
      - **consigner la baseline** (dans le message de commit ou une note) : rétention comptée
        7 j/30 j, revues/jour, taille de pile due.
- [ ] 2. **Bascule** : l'utilisateur coche « Planification adaptative » dans Réglages
      (→ `ST.set.adaptive=true`). AUCUN changement de code, aucun push, aucune due réécrite —
      le nouveau calcul s'applique au fil des réponses. `so/sn` continuent d'être journalisés
      (le shadow devient l'audit inverse).
- [ ] 3. **Vérification à ~30 jours** (export réel vs baseline) — cibles d'ALGORITHM.md §7 :
      rétention comptée 30 j dans [0.81, 0.85] ; rétention de la strate intervalle ≥ 7 j
      ≥ baseline ; charge ≤ 1.15× baseline ; taux d'échec des ennemies en baisse ≥ 5 points ;
      leeches (`isLeech`) ≤ 20 items (liste remise à l'utilisateur pour retravail mnémonique).
- [ ] 4. **Ajustement si hors cible** : UNIQUEMENT via `TARGET_RETENTION` (engine.js) —
      bornes [0.78, 0.88], pas de ±0.02 max par ajustement, au plus 1×/mois, hors-ligne,
      par commit git. Jamais `EASE_LOSS` à la main (dérivé). Règle : rétention < 0.80 et
      charge acceptée → monter à 0.85 ; charge intenable → descendre à 0.80 ; sinon ne rien
      toucher. ⚠️ Un changement de `TARGET_RETENTION` modifie des valeurs attendues dans
      `tests/adaptive.test.mjs` : mets-les à jour dans le MÊME commit (procédure R6 niveau 1).
- [ ] 5. **Rollback** : décocher le toggle (`adaptive=false`) restaure la planification legacy
      immédiatement — les `e` restent stockés, inertes. Si deux ajustements de
      `TARGET_RETENTION` ne suffisent pas : rollback + post-mortem sur l'export. Le système
      legacy reste intact en dessous, par construction.

### R17 — Ajouter (ou retirer) un module UI

**Principe.** Tout écran/exercice autonome est un MODULE CONTRACTUEL (§2.3). L'ajout suit
TOUJOURS le même pattern en 6 points — c'est ainsi que `numbers.js` (v21) a été ajouté sans
toucher au moteur ni à l'état. **Un module ne lit/écrit JAMAIS localStorage** : l'état entre
par `opts`, sort par des callbacks branchés dans app.js.

- [ ] 1. **Le fichier** `docs/monmodule.js` : IIFE double environnement (§2.3), partie
      `pure` testable sans DOM + `renderXxx(container, opts)`. CSS auto-injecté une fois
      (`<style id="monmodule-styles">`), classes préfixées `.mon-*`, variables `:root`
      uniquement (compatible 4 thèmes). Tout texte par `esc(...)`. Données absentes ⇒ neutre.
- [ ] 2. **Le `<script>` dans `docs/index.html`** : ajoute `<script src="./monmodule.js"></script>`
      APRÈS ses données éventuelles (`*-data.js`) et **AVANT `app.js`** (§2.2). Ne réordonne rien
      d'autre.
- [ ] 3. **L'intégration dans `app.js`** UNIQUEMENT, gardée par `if(window.SORI_MONMODULE){...}`,
      dans le `render*()` de l'onglet concerné. L'état sort/rentre par callbacks : `speak` →
      `ttsSpeak` (texte brut, pas de MP3) ou `speak(kr,id)` (item du deck) ; journalisation →
      `logAnswer(ok, "monkind")` (un kind NEUF, additif) ; records → `ST.<champ>` via un setter.
      L'app doit rester fonctionnelle si le module ou ses données manquent.
- [ ] 4. **`ASSETS` dans `docs/sw.js`** : ajoute `"./monmodule.js"` à la liste (sinon pas de
      hors-ligne pour ce fichier).
- [ ] 5. **Bump `CACHE`** (`sori-vNN` → `sori-vNN+1`) — comme toute release qui touche `docs/`.
- [ ] 6. **Doc** : une ligne dans la table §2.4 (API, où c'est appelé, droits/interdits), et si
      le module introduit un champ d'état ou un kind de journal, documente-le en §3.4.
      Optionnel mais encouragé : une page de test `docs/design/monmodule-test.html`.
- [ ] 7. **Retirer un module** = l'inverse : retirer le `<script>`, le bloc `if(...)` d'app.js,
      la ligne `ASSETS`, bumper `CACHE`. NE SUPPRIME PAS le fichier ni ses ids/kinds de la doc
      d'un coup — un kind de journal déjà écrit reste dans l'historique des utilisateurs
      (additif à vie) ; garde-le documenté comme « retiré », ne le recycle jamais.
- [ ] 8. `node --check docs/monmodule.js` ; `node --test tests/` (37 vert) ; test local
      (l'écran s'affiche, une réponse bonne ET une mauvaise). Release → **R7**.

### R18 — Sauvegarde & restauration cloud (le canal principal de progression)

**Principe.** Depuis la v11 (backup) et la v26 (restore), le repo **privé**
`mnafati-cloud/sori-data` est le canal de progression à DOUBLE SENS. L'utilisateur n'a plus à
manipuler de fichier : le cloud sauvegarde ET restaure tout seul. Les boutons vivent dans la
**surcouche Réglages** (`openSettings()`, ouverte par la roue ⚙️ du header — depuis v28, plus dans
`renderStats()`). L'export/import fichier est un SECOURS hors-ligne (replié dans un `<details>`).

- [ ] 1. **Sauvegarde (côté app)** : `cloudBackup()` pousse le payload complet (§3.5) via l'API
      GitHub dans `exports/latest.json` (écrasé) + `exports/sori-export-AAAA-MM-JJ.json` (daté).
      Déclenchée par le bouton ☁️ ET automatiquement (`autoCloudBackup()`) **à chaque fin de bloc**
      (Réviser, boss, Écoute) avec un **throttle de 5 min** via `ST.lastCloudTs` (v28 — avant : 1×/jour).
      Jeton `sori-gh-token`, local au téléphone, jamais exporté.
- [ ] 2. **Restauration (côté app)** : bouton **↓ Restaurer** → `cloudRestore()` : télécharge
      `exports/latest.json`, vérifie `app === "sori"` + `state` présent, puis **confirmation à
      MINUTEUR** `confirmRestore(when, loss)` (v28) : modale rappelant ce qui sera perdu, bouton
      **Confirmer grisé ~5 s** (compte à rebours visible), **Annuler cliquable à tout instant**
      (clic hors carte = annuler). Sur confirmation → `applyImportedState(data.state)` — MÊME
      migration douce que le chargement (`Object.assign({}, DEF_SET, s.set)`, conteneurs par
      défaut) : une sauvegarde ancienne reste valide à vie ; l'overlay se ferme.
- [ ] 3. **Secours fichier (hors-ligne)** : Export 📤 (partage `sori-export-AAAA-MM-JJ.json` vers
      OneDrive) et Import 📥 (relit un fichier, même `applyImportedState`). À utiliser quand le
      cloud est indisponible (pas de réseau, pas de jeton).
- [ ] 4. **Comment MOI (Claude) je lis les données** — à chaque analyse de progression :
      1. Récupère un token PC (Git Credential Manager, cf. R15) — **jamais** celui du téléphone.
      2. `GET https://api.github.com/repos/mnafati-cloud/sori-data/contents/exports/latest.json`
         (en-tête `Accept: application/vnd.github.raw` pour le brut, sinon décode `content` en
         base64), fichier téléchargé **HORS du repo**, dans `$TEMP` — la mécanique exacte est en R15.
      3. **LIS `state.reports` EN PREMIER** (P12) : ce sont les feedbacks 🐞 écrits par
         l'utilisateur, avec le contexte de la carte. Ils dictent les priorités avant toute
         analyse d'agrégats. Ils ne sont JAMAIS auto-effacés → recoupe les dates (`d`) pour ne
         pas retraiter un feedback déjà traité.
      4. Ensuite seulement : agrégats (`items` triés par `ko`, rétention `ok1/ko1`, shadow
         `sn/so`, distribution `e` — R15/R16).
      5. Hygiène données personnelles (R15) : le fichier reste dans `$TEMP`, supprimé après
         analyse ; jamais collé en entier dans un commit ou un fichier du repo.

### R19 — Générer/fusionner les gloses mot-à-mot (`EXTRA[id].gl`)

**Principe.** Chaque phrase d'exemple (`EXTRA[id].ex`) peut porter un tableau `gl` de gloses FR,
**une par mot** (eojeol séparé par espaces). Il alimente la « traduction d'un mot au clic »
(réglage opt-in `wordgloss`). La contrainte vitale est l'ALIGNEMENT : `gl.length` DOIT égaler le
nombre de mots de `ex` — app.js zippe par index. Génération par le workflow multi-agent
`sori-gloses` (génération + relecture adversariale vs `exFr`), fusion par `tools/merge_gloss.py`.

- [ ] 1. **Préparer l'entrée** : un script écrit `[{i,id,head,ex,exFr,ntok}]` par phrase, puis le
      découpe en petits fichiers de lot `in_<b>.json` (les agents lisent par CHEMIN, pas via
      `args` — trop volumineux). `ntok = len(ex.split())` sert de garde-fou dans le prompt.
- [ ] 2. **Lancer le workflow `sori-gloses`** (30 lots × ~55 phrases) : stage `gen` écrit
      `gen_<b>.json = [{id,ex,gl}]` ; stage `verif` (pipeline) relit et corrige vers `ver_<b>.json`.
      Règle de glose : nom+particule = sens+rôle ; verbe/adjectif conjugué = sens + **forme du
      dictionnaire** entre parenthèses ; ≤ ~40 caractères.
- [ ] 3. **Fusionner** : `python tools/merge_gloss.py <dossier_gloss_out>`. Il préfère `ver_<b>`,
      retombe sur `gen_<b>`, et **n'ajoute `gl` QUE si `len(gl) == len(ex.split())`** (les
      désalignements sont comptés et ignorés, pas écrits). Garde-fou d'ids inclus (aucune clé
      hors seed). Lis la sortie : `gloses ajoutees`, `desalignements ignores`, `lots manquants`.
- [ ] 4. Si des lots manquent ou beaucoup de désalignements : relance juste ces lots du workflow
      (les fichiers `in_<b>.json` sont là), re-fusionne. `merge_gloss.py` est idempotent.
- [ ] 5. **Audio des phrases** si de nouvelles `ex` sont apparues : `python tools/make_audio.py --ex`.
- [ ] 6. `node --test tests/` (37 vert), test local (réglage 👆 activé → taper un mot affiche sa
      glose ; réglage 🔊 activé → le bouton lit la phrase). Bump `CACHE`. Release → **R7**.

### R20 — Classer/fusionner les niveaux CEFR (`EXTRA[id].cefr`)

**Principe.** Chaque item du deck porte un niveau CEFR (`A1`/`A2`/`B1`/`B2`/`C1`) dans `EXTRA[id].cefr`.
C'est la **fondation** de l'estimation de niveau (examen adaptatif) et du ciblage des vagues de
contenu. **Estimation par modèle** (workflow `sori-niveaux`), PAS une liste officielle TOPIK :
à traiter comme un signal solide mais approximatif — toute UI qui l'expose doit dire « estimation ».

- [ ] 1. **Préparer l'entrée** : un script écrit `[{i,id,kr,fr,type,domain}]` par item (domain =
      thème SANS son préfixe de niveau, pour ne pas biaiser le jugement), découpé en lots
      `in_<b>.json` (lus par CHEMIN). Le préfixe de thème a2/b1/b2 est un simple héritage d'écriture,
      pas un calibrage — on re-juge le mot sur sa fréquence réelle.
- [ ] 2. **Lancer le workflow `sori-niveaux`** (30 lots × ~72 items) : stage `Classer` écrit
      `cls_<b>.json = [{id,cefr}]` ; stage `Calibrer` relit et corrige (rabaisse les mots trop
      hauts, monte les rares) vers `ver_<b>.json`. Grille ancrée sur la FRÉQUENCE (pas la longueur),
      règle « en cas de doute, bande la plus basse ».
- [ ] 3. **Fusionner** : `python tools/merge_levels.py <dossier_lvl_out>`. Préfère `ver_<b>`,
      retombe sur `cls_<b>`, valide `cefr ∈ {A1,A2,B1,B2,C1}`, **crée une entrée EXTRA minimale**
      pour les items sans trivia. Garde-fou d'ids. Lis la sortie : `créés/mis à jour`, `lots
      manquants`, **la distribution** (une majorité A1-B1, B2 minoritaire, C1 exceptionnel = sain ;
      si tout part en B1/B2 → le calibrage a surestimé, relance le stage Calibrer).
- [ ] 4. Idempotent : re-lançable, met à jour `cefr` sans toucher `ex`/`gl`/`note`. Bump `CACHE`,
      `node --test tests/` (37 vert), release → **R7**. (Invisible dans l'app tant qu'aucune UI ne
      lit `cefr` — c'est une donnée de fondation.)

### R21 — Ajouter une VAGUE DE CONTENU RICHE (toutes les features nourries)

**Principe.** Chaque nouvel item DOIT nourrir TOUTE la chaîne, sinon on crée des trous (un mot sans
audio, une phrase sans glose, un item sans niveau faussent les stats/évaluations). L'orchestration
(vague 5, +398 items) enchaîne 5 étapes ; `tools/merge_wave.py` fait le cœur.

- [ ] 1. **Liste anti-doublon** : écrire `existing_kr.json` (tous les `kr` du deck) que les agents
      lisent pour ne pas régénérer un mot présent.
- [ ] 2. **Workflow `sori-contenu-vN`** (cellules niveau × domaine) : chaque agent génère N items
      NEUFS `{fr, kr, type, theme, cefr, ex, exFr, note?, conj?}` (theme = `<niveau>::<domaine>`,
      kr en forme dico pour verbes/adj), stage `Verifier` = relecture native + anti-doublon +
      calibrage niveau → `ver_<k>.json`. Pondérer les cellules vers les bandes MINCES (cf. la
      distribution `cefr`) pour la validité des évaluations.
- [ ] 3. **`python tools/merge_wave.py <dir_cells> pack-AAAA-MM-vN`** : dédup (kr vs deck + interne),
      écrit `tools/packs/<nom>.json`, régénère `data.js` (garde-fou d'ids), fusionne
      `ex/exFr/note/conj/cefr` dans `extra.js`, émet `new_ex_ids.json` (ids neufs avec `ex`).
- [ ] 4. **Gloses** (R19) sur les nouvelles phrases : construire l'entrée depuis `new_ex_ids.json`
      (ou « items EXTRA avec `ex` mais sans `gl` »), workflow `sori-gloses-vN`, `merge_gloss.py`.
- [ ] 5. **Audio** (R3) : `python tools/make_audio.py` (mots + phrases) — relançable, ne génère que
      les nouveaux `<id>.mp3` et `<id>-ex.mp3`, régénère `AUDIO`/`AUDIO_EX`.
- [ ] 6. **Contrôle d'intégrité OBLIGATOIRE** : pour chaque id neuf, vérifier data + `cefr` + `ex` +
      `gl` (aligné) + MP3 mot (∈ AUDIO) + MP3 phrase (∈ AUDIO_EX) = **zéro trou**. Puis `node --check`
      les JS, `node --test` (37 vert), bump `CACHE`, release → **R7**. Commit incluant les `.mp3`.

### R22 — Combler la LISTE OFFICIELLE (niveaux authentiques, par vagues)

**Principe.** La couverture cible est la liste graduée officielle (국립국어원 NIKL + TOPIK). On la
récupère, on **recalibre** nos mots présents sur leur niveau officiel, et on **génère les manquants**
par vagues — le mot ET son niveau sont fournis (autorité), l'IA ne produit que le contenu pédagogique.

- [ ] 1. **Récupérer la liste** : `curl -L https://raw.githubusercontent.com/julienshim/combined_korean_vocabulary_list/master/results.tsv`
      (6642 mots ; colonnes rank/word/pos/hanja/expl/nikl_level/topik_level). Sans clé API.
- [ ] 2. **Mapping officiel→CEFR** (5 bandes, cf. §1 v39) : 초급+A=A1 ; 초급 autre=A2 ; 중급+A/B/∅=B1 ;
      중급+C=B2 ; ∅(hors NIKL)+C=C1 ; ∅+A=A2 ; ∅+B=B1. Nettoyer les mots (retirer digits homonymes,
      exclure 접사/조사/어미).
- [ ] 3. **Recalibrer** : pour chaque item du deck dont `kr` (ou base sans 하다) est dans la liste,
      écrire `EXTRA[id].cefr` = niveau mappé. (~1946 mots à la v39.)
- [ ] 4. **Générer les manquants** (par niveau, débutant→haut) : workflow `sori-officiel-<niveau>`,
      entrée `{word,pos,hanja,expl,cefr}` par lot ; l'agent produit `{fr,kr(=word),type:word,theme,
      cefr(=fourni),ex,exFr,note?,conj?}`. Puis chaîne **R21** (merge_wave → gloss R19 → audio R3 →
      intégrité). Reste à faire après v39 : ~2773 mots 중급 (intermédiaire) + l'avancé.

---

## 6. Pièges connus (vécus)

### P1 — Le service worker qui sert du périmé
- **Symptôme** : tu pousses, mais le téléphone montre l'ancienne version pendant des jours.
- **Cause** : histoire d'avant la v4 — un SW cache-first sert le cache pour toujours. Depuis,
  `sw.js` est **network-first avec `fetch(…, {cache:"no-cache"})`** : chaque requête revalide
  (304 via ETag quasi gratuit), le cache ne sert QUE hors-ligne. Le SW n'intercepte pas le
  cross-origin (api.github.com — nécessaire au cloud backup).
- **Règles** : ne JAMAIS revenir à du cache-first. Toujours bump `CACHE` (purge des vieux
  caches à l'activation — SAUF `sori-audio-store`, exclusion à préserver). Si une mise à jour
  ne paraît pas : c'est presque toujours GitHub Pages qui n'a pas fini (2 min) — vérifie avec
  le `curl` de R8 avant d'accuser le téléphone.
- **Interdit absolu** : « Effacer les données du site » comme remède — ça supprime AUSSI le
  localStorage, donc toute la progression.

### P2 — Les voix TTS asynchrones sur Android
- **Symptôme** : coréen lu avec un accent français, ou aucune voix au premier chargement.
- **Cause** : `speechSynthesis.getVoices()` renvoie une liste VIDE au chargement sur Android ;
  les voix arrivent en asynchrone.
- **À préserver** : `pickVoice()` est appelé au boot, ré-appelé sur `onvoiceschanged`, ET en
  dernier recours dans `ttsSpeak()`. Ne « simplifie » jamais ça. Depuis la v14, TOUT le deck a
  son MP3 natif — le TTS ne reste critique que pour les scénarios et les textes hors deck.

### P3 — `curl -d` avec de l'UTF-8 → 400 sur l'API GitHub
- **Cause** : l'encodage de la ligne de commande Windows mutile l'UTF-8 inline.
- **Remède** : JSON dans un fichier UTF-8 **sans BOM**, puis `--data-binary "@corps.json"`.
  Jamais de JSON non-ASCII inline dans `-d`.

### P4 — PowerShell 5.1 écrit de l'UTF-16 par défaut
- **Symptôme** : un fichier de `docs/` régénéré via `Out-File`/`>` PowerShell rend l'app blanche.
- **Remède** : ne génère JAMAIS un fichier de `docs/` avec PowerShell. Les scripts Python
  écrivent UTF-8 sans BOM. Si PowerShell est inévitable : `-Encoding utf8` + vérifier.

### P5 — git et OneDrive ne cohabitent pas
- Le repo est dans `C:\Users\33785\dev\sori`, délibérément HORS OneDrive (verrous sur `.git/`,
  conflits silencieux). Ne le déplace jamais. Les exports de l'utilisateur vont sur OneDrive ;
  le code vit dans `dev/` et sur GitHub.

### P6 — Encodage console : `UnicodeEncodeError` dans les scripts Python
- **Remède** : avant tout script : `export PYTHONIOENCODING=utf-8` (Git Bash) ou
  `$env:PYTHONIOENCODING="utf-8"` (PowerShell). Les FICHIERS produits sont corrects dans tous
  les cas — seul l'affichage console casse.

### P7 — Pourquoi les ids kit/pack sont des hash (et doivent le rester)
- **Histoire** : les phrases du kit étaient numérotées `kit-001`… en sautant les doublons ; un
  changement de la liste décalait tous les numéros et orphelinait la progression (corrigé au
  commit `8130664`).
- **Depuis** : `id = "kit-"/"pack-" + sha1(texte_coréen)[:8]` — insensible à l'ordre et aux
  régénérations. **Ne change jamais** la fonction de hash, la casse, ni la troncature à 8.
- **Corollaire** : corriger le TEXTE coréen d'une phrase kit/pack change son id → c'est un
  NOUVEL item (l'ancien doit rester dans la liste/le pack). Pour une correction de texte,
  demande d'abord.

### P8 — Dates codées en dur dans `tools/`
- `build_data.py` : `TODAY` est une date FIXE (ligne ~16) — mets-la à jour avant chaque
  rebuild, sinon les échéances du seed sont ancrées dans le passé.
- `make_icons.py` : chemins corrigés vers `docs\` (l'ancien bug `app\` est réparé — ne le
  « restaure » pas).

### P9 — Cache navigateur en test local : l'index audio (ou data.js) qui SEMBLE périmé
- **Symptôme** : tu viens de régénérer `data.js` / `audio/index.js` / un module, tu recharges
  http://localhost:8123… et la page montre toujours l'ancien contenu (nouveau mot introuvable,
  MP3 « manquant » alors que le fichier existe).
- **Cause** : `python -m http.server` n'envoie aucun `Cache-Control` → le navigateur applique
  son cache heuristique ; et si un service worker s'est enregistré sur localhost lors d'un test
  précédent, il sert en plus SON cache.
- **Remède, dans l'ordre** : (1) DevTools ouverts → onglet Network → coche « Disable cache » →
  recharge ; (2) rechargement forcé Ctrl+Shift+R ; (3) fenêtre de navigation privée ;
  (4) dernier recours : change de port (`--directory docs 8124`) — un autre origin = zéro cache.
  Sur LOCALHOST uniquement, DevTools → Application → Service Workers → « Unregister » est
  acceptable. **Sur le téléphone, jamais** (P1).
- **Réflexe** : avant de « déboguer » un contenu régénéré qui n'apparaît pas, vérifie d'abord
  le fichier sur disque (`grep` l'id dedans) — si le disque est bon, c'est CE piège.

### P10 — `DEF_SET` est verrouillé par un test contractuel
- **Fait** : le test « DEF_SET et STEP : valeurs contractuelles » (fin de
  `tests/engine.test.mjs`) fait un `assert.deepEqual` sur l'objet ENTIER.
- **Conséquence** : TOUTE modification de `DEF_SET` (même un simple ajout de clé) fait échouer
  les tests — et donc la CI — tant que le test n'est pas mis à jour dans le **même commit**.
  Ce n'est pas une corvée, c'est le garde-fou : il force la relecture de la règle « additif
  seulement » (R4). Ne « répare » jamais en supprimant le test.

### P11 — Un id de quête, d'événement ou de scénario ne se réutilise JAMAIS
- **Fait** : le téléphone stocke des états indexés par ces ids : `ST.evDismiss[eventId]`
  (masquage, PERMANENT), `ST.qdone.ids[questId]` (réclamée aujourd'hui), `ST.scen[scenarioId]`
  (record, permanent). Les ids de badges sont aussi des identités affichées.
- **Conséquence** : un id recyclé HÉRITE de l'état de l'ancien — un nouvel événement qui reprend
  un id masqué n'apparaîtra JAMAIS chez l'utilisateur, sans erreur nulle part. C'est le bug le
  plus silencieux du projet.
- **Règle** : retirer un objet du fichier de données = OK ; réutiliser son id = JAMAIS.
  Avant de créer un id : `git log -p --all -- <fichier> | grep '"mon-id"'` → aucune occurrence.

### P12 — Les feedbacks 🐞 de l'utilisateur sont dans `state.reports` de la sauvegarde cloud
- **Fait** : quand l'utilisateur écrit un rapport 🐞 (bouton opt-in), il est stocké dans
  `ST.reports` (§3.4) et **embarqué dans chaque sauvegarde cloud** (`exports/latest.json` du
  repo privé sori-data). L'utilisateur ne les voit plus après envoi (seul un compteur dans
  Stats) : il COMPTE sur toi pour les lire. Ils ne sont JAMAIS auto-effacés (cap 100).
- **Conséquence** : si tu analyses la progression sans lire `state.reports`, tu passes à côté du
  seul canal où l'utilisateur te parle directement — avec le contexte exact (onglet, carte,
  dernière réponse) de chaque souci.
- **Règle** : à CHAQUE analyse d'un export cloud, **lis `state.reports` EN PREMIER** (R18 point
  4) et traite-les en priorité avant les agrégats. Recoupe les dates (`d`) pour ne pas
  retraiter un feedback déjà pris en compte à une analyse précédente.

### P13 — L'alignement mot↔glose de `EXTRA[id].gl` (désactivation silencieuse)
- **Fait** : la « traduction d'un mot au clic » (v27) zippe PAR INDEX les mots de `ex`
  (`ex.trim().split(/\s+/)`) avec le tableau `gl`. `showTrivia` n'active la fonctionnalité pour
  une entrée QUE si `gl.length === nombre de mots` — sinon la phrase s'affiche normale, sans
  spans cliquables, **sans aucune erreur**.
- **Conséquence** : régénérer une phrase `ex` (changer un mot, ajouter/retirer un espace, coller
  une ponctuation) sans régénérer `gl` casse l'alignement → la glose disparaît en silence pour
  cette carte. Un `gl` écrit à la main avec un décompte faux fait pareil.
- **Règle** : `gl` se régénère TOUJOURS par la recette R19 (le workflow tokenise comme le JS, et
  `merge_gloss.py` refuse d'écrire un `gl` désaligné). Le découpage Python `ex.split()` et le JS
  `ex.trim().split(/\s+/)` DOIVENT rester équivalents — ne change ni l'un ni l'autre isolément.
  Contrôle rapide : `sum(1 for v in EXTRA.values() if v.get('gl') and len(v['gl'])!=len(v['ex'].split()))` doit être 0.

---

## 7. Checklist de non-régression avant tout push

À dérouler INTÉGRALEMENT avant `git push`, quel que soit le changement :

- [ ] 1. `node --test tests/` : 100 % vert (37 tests minimum — 20 engine + 17 adaptive, 0 fail,
      0 cancelled).
- [ ] 2. `node --check` sur chaque JS de `docs/` modifié ou ajouté (la CI le fait sur TOUS —
      un fichier de données mal formé casse l'app entière au chargement).
- [ ] 3. La clé `sori-state-v1` et la sémantique de `s`/`i`/`d`/`e`/`ok`/`ko` sont inchangées
      (`git diff docs/app.js docs/engine.js` relu à cet œil). `computeAnswerLegacy` : intouché.
- [ ] 4. Si `data.js` a été régénéré : le build a fini SANS « ABANDON » (garde-fou d'ids
      intégré) ; en cas de doute, la double-vérification R1.6 est passée.
- [ ] 5. Si `extra.js` a changé : la validation JSON + ids de R2.2 est passée.
- [ ] 6. Si `DEF_SET` a changé : uniquement des AJOUTS de clés, et le test contractuel mis à
      jour dans le même commit (P10).
- [ ] 7. Si un id a été créé (item, événement, quête, badge, scénario) : il est NEUF (jamais
      dans l'historique git du fichier — P11). Aucun id existant modifié ou supprimé.
- [ ] 8. `CACHE` bumpé dans `docs/sw.js` (jamais deux releases avec la même version) ; tout
      nouveau fichier JS/CSS de `docs/` ajouté à `ASSETS` ; l'exclusion `sori-audio-store`
      toujours en place.
- [ ] 9. Test local fait (serveur 8123, piège P9 en tête) : une carte de Réviser (avec trivia +
      « Continuer → »), une série d'Écoute + la carte Écoute passive + l'entraîneur de nombres
      (une série 🔢), Voyage (recherche + un scénario + 🔊 kit), Stats (quêtes/badges, carte Bilan
      avec ses 3 profils, réglages, un export OU une sauvegarde cloud). Modules touchés
      smoke-testés via leur page `docs/design/*-test.html` quand elle existe.
      Console navigateur sans erreur.
- [ ] 10. `git status` relu ligne à ligne : AUCUN `*.anki2`, AUCUN `sori-export-*.json`, aucun
      fichier hors sujet. Les packs `tools/packs/*.json` nouveaux SONT à committer.
- [ ] 11. `docs/data.js`, `docs/extra.js` et `docs/audio/*` n'ont PAS été édités à la main
      (seulement via leurs scripts / recettes).
- [ ] 12. Le message de commit dit quoi, pourquoi, et l'effet visible pour l'utilisateur.

---

## 8. Glossaire

| Terme | Définition |
|---|---|
| **SRS** | Spaced Repetition System — répétition espacée : plus on réussit un item, plus il revient tard. |
| **Échelle de maîtrise / stage** | Position 0-5 d'un item : 0 nouveau · 1 QCM facile · 2 QCM piégeux · 3 production (QCM FR→KR ou word bank) · 4 rappel indicé · 5 rappel pur. Réussir monte d'un stage, échouer descend de deux (plancher 1). |
| **Seed** | Le contenu de base : `window.SEED` dans `docs/data.js` (~2154 items ; compte exact = `SEED.meta.counts`), généré depuis le snapshot Anki + table KIT + packs. Ne s'édite jamais à la main. |
| **Delta** | L'entrée `ST.items[id]` du localStorage : ce que l'utilisateur a fait de l'item (`s,i,d,e,ok,ko`). Prime toujours sur le seed (fonction `eff()`). |
| **Pack** | Fichier `tools/packs/*.json` de contenu durable (vagues de vocabulaire vérifiées). Fusionné à CHAQUE régénération du seed, ids stables `pack-<hash>`, dédupliqué par texte coréen. |
| **Snapshot Anki** | `tools/snapshot.anki2` — copie figée de l'ancienne collection Anki, source historique du seed. Fossile gitignoré, uniquement sur la machine de dev. |
| **Ennemie (leech historique)** | Item avec ≥ 4 échecs dans l'historique Anki (`enemy: true`, 79 items). Boss fight + priorité trivia. |
| **Leech (adaptatif)** | `isLeech()` : ease au plancher (1.3) ET `ko ≥ 8`. Dérivé, jamais stocké. Affiché dans Stats (« Sangsues »). |
| **Ease (`e`)** | Multiplicateur personnel par mot (1.3-3.0, défaut neutre 2.2), cœur de l'algorithme adaptatif (ALGORITHM.md). Accumulé depuis la v9 (phase ombre), utilisé par la planification seulement si `set.adaptive=true`. |
| **Phase 1 / phase 2** | Phase 1 « ombre » : planification legacy bit-à-bit, ease et métriques accumulées. Phase 2 : `adaptive=true`, planification à l'ease. Bascule et critères : R16. |
| **Shadow (`so`/`sn`)** | Sommes journalières des intervalles qu'auraient donnés legacy (`so`) et adaptatif (`sn`) sur les succès comptés — pour comparer les deux systèmes sans risque. |
| **Révision comptée (`ok1`/`ko1`)** | 1re présentation espacée du jour, non anticipée (`counted`). La mesure « propre » de rétention (`retention7`). |
| **Kit (ancien voyage)** | Métadonnée historique `kit: true` conservée avec les mots et leur progression. Depuis v182 : aucun réglage, filtre, drill ni priorité d’introduction spécifiques. |
| **Conf / sosies** | Champ `conf` : jusqu'à 6 ids de mots ressemblants. Distracteurs « piégeux » dès le stage 2. |
| **File / PENDING** | Session du jour : échues + nouvelles, plafonnée à `sessionMax` (120). Le surplus est proposé en fin de session. |
| **Bonus / Entraînement libre** | 10 cartes qui ne touchent PAS la planification (contrairement au boss fight, qui compte). |
| **Boss fight** | Session sur les 20 ennemies les plus faibles. Compte pour la planification (en phase 2, les succès trop anticipés deviennent des no-ops — voulu). |
| **Dictée** | Mode Écoute, 1 question sur 2 : on entend le mot, on choisit le HANGUL parmi des sosies. |
| **Écoute passive** | Module `player.js` : playlist MP3 mains-libres, écran verrouillé, contrôles MediaSession (4 modes : kit, ennemies, en cours, tout le connu). Aucun enregistrement. |
| **Mode avion** | Bouton des Réglages : télécharge tous les MP3 du deck (~2154) dans le cache `sori-audio-store` (jamais purgé par le SW) pour un hors-ligne total. |
| **Trivia / EXTRA** | Encart d'aide après une réponse (exemple, 활용 conjugaison, 💡 note) : `window.EXTRA`, curé par lots via merge_extra/merge_pack. |
| **Scénario** | Simulation dialoguée (`scenarios-data.js` + `scenarios.js`) : répliques NPC + choix commentés. Record « du premier coup » dans `ST.scen`. |
| **Bilan de niveau** | Examen blanc TOPIK-lite (module `exam.js`) : 40 questions, 4 sections stratifiées, historique `ST.exams`. ZÉRO effet sur la planification. **3 profils** (Débutant/Standard/Avancé) + **chrono 10 min optionnel** (constate, ne bloque pas). Champs additifs `profile`/`timeSec`/`overtime` ; `buildExam` reste rétrocompatible en 2 args. |
| **Nombres à l'oreille** | Module `numbers.js` (onglet Écoute) : prix/heures/dates/quantités générés à l'infini, TTS en texte brut (pas de MP3). Convertisseurs purs (sino/natif/…). ZÉRO effet planification ; kind de journal `nombres`. |
| **Rapport 🐞** | Feedback utilisateur (bouton opt-in `ST.set.report`) stocké dans `ST.reports` (cap 100), embarqué dans la sauvegarde cloud pour lecture par Claude (P12, R18). Non auto-effacé. |
| **Quêtes du jour** | 3 objectifs quotidiens déterministes (hash de la date, module `quests.js`), bonus XP à réclamer. Des planchers, jamais des plafonds. |
| **Badges** | 13 jalons calculés à la volée (streak, mots mûrs, collection…). Jamais stockés. |
| **XP / niveaux 급** | Points par réponse (+ bonus quêtes), paliers 9급→초단 (`XP_LEVELS`). Plancher motivant, jamais bloquant. |
| **Événement** | Carte temporaire de l'écran Stats (countdown/message/challenge), pure donnée dans `events-data.js`. Recette R10 / MAINTENANCE-EVENTS.md. |
| **Thème** | Habillage graphique (`themes.css`/`themes.js`) : seoul (défaut) · nuit · hanji · dansaekhwa. Clé localStorage `sori-theme`. |
| **Cloud backup / restore** | Sauvegarde quotidienne automatique + bouton ☁️ vers le repo privé `sori-data` (API GitHub, jeton `sori-gh-token` local au téléphone) ; restauration par le bouton ↓ (`cloudRestore` télécharge `latest.json`, migration douce). Canal principal de progression (R18). Lecture par Claude : R15/R18. |
| **Due / itv** | `due` = date de prochaine révision (`AAAA-MM-JJ`) ; `itv` = intervalle en jours qui a produit cette date. |
| **Migration douce** | Au chargement ET à l'import : `Object.assign({}, DEF_SET, s.set)` + défauts pour les conteneurs manquants. Un vieil état/export reste valide à vie ; les champs inconnus sont préservés. |
| **Service worker (SW)** | `docs/sw.js` — hors-ligne + mises à jour. **Network-first** ; `CACHE` à bump à chaque release ; n'intercepte pas le cross-origin ; ne purge jamais `sori-audio-store`. |
| **PWA** | Progressive Web App : le site installé comme une app Android (manifest + service worker). |
| **GitHub Pages** | Hébergement statique : branche `main`, dossier `docs/`, ~1-2 min de déploiement après push. |
| **edge-tts** | Bibliothèque Python appelant la synthèse neurale Microsoft Edge — produit les MP3 (`ko-KR-SunHiNeural`, rate −15 %). |
| **Streak** | Jours consécutifs avec au moins une réponse (🔥). Aujourd'hui pas encore joué ne casse pas la série. |
| **Saisie hangul (typing)** | Module `typing.js` : au stage 5 (mots), taper la réponse à l'IME coréen au lieu de l'auto-évaluation. Opt-in `ST.set.typing`, 50 % du temps. Juge syllabique tolérant (NFC, Levenshtein ≤ 1, espacement), l'utilisateur tranche les fautes de frappe IME. Kind `type`. |
| **Pages de test (`docs/design/`)** | Pages HTML autonomes par module (events-test, quests-test, exam-test, search-test, player-test, theme-test, typing-test, numbers-test) : vraies données + vrai moteur + checks automatiques. À enrichir à chaque évolution du module concerné. |

---

## 9. Profil grammatical & histoire générée

> **État au 2026-07-22 (v120)** : **livré et branché**. Écran « Histoire » accessible depuis
> l'onglet Exercices (carte-lanceur, comme Conversation). `grammar.js`, `grammar-data.js` et
> `story.js` sont chargés par `index.html` (avant `app.js`) et listés dans `ASSETS` de `sw.js`.

### 9.1 L'idée

Les 1050 cartes-**phrases** du deck passent par FSRS comme les mots. Maîtriser
« 요즘 일이 많아서 너무 피곤해요 » est une **preuve datée** que l'apprenant comprend 아서. Personne
n'exploitait ce signal. Le profil grammatical le consolide : on ne crée aucun exercice, aucune
donnée d'apprentissage nouvelle — **on lit autrement l'état existant** (leçon v67 : ne plus
construire d'exercice spéculatif). Le but : un narrateur LLM qui écrit un feuilleton coréen
calibré sur ce que l'apprenant sait **exactement**, vocabulaire ET grammaire.

### 9.2 Les trois pièces

| Fichier | Rôle | Pur ? |
|---|---|---|
| `docs/grammar.js` | `STRUCTS` (inventaire fermé de 38 structures A1-B1), `tagStructures(kr, lex)`, `grammarProfile(list)` | oui — zéro DOM, zéro localStorage, double export `window`/CommonJS comme `engine.js` |
| `docs/grammar-data.js` | `GRAMMAR_TAGS = { idCarte: [idsStructure] }` — **GÉNÉRÉ**, ne pas éditer à la main | donnée |
| `docs/story.js` | l'écran : `renderHome` / `renderChapter`, l'appel modèle, et `pure = { pickTargets, buildSystem, lintChapter, trimStore }` | partie pure testée sous Node |
| `tools/grammar_tag.mjs` | build-time : passe machine + **vérification LLM** → régénère `grammar-data.js` | outil Node |
| `tools/story_trial.mjs` | preuve de concept hors app (a servi à valider la matière avant l'écran) | outil Node |

**Câblage** (`docs/app.js`) : `openStory()` (miroir d'`openConversation`), `grammarProfileNow()`
qui croise `BASE_IDS`/`eff(id)` avec `GRAMMAR_TAGS`, la carte-lanceur dans `renderExercices()`,
et le stockage `storyChapters()`/`storySave()`.

**Où vivent les données** — décision structurante, ne pas la défaire :

| Donnée | Où | Pourquoi |
|---|---|---|
| Fil du feuilleton (`summary`, `lastTargets`) | `ST.story`, ~300 o | doit survivre à une restauration cloud, sinon l'histoire perd le fil |
| Chapitres (~4 Ko pièce) | `localStorage["sori-story-ch"]`, **hors ST** | volumineux et **régénérables** ; les mettre dans ST ferait exploser l'export (piège v65, limite ~1 Mo) |

Migration : `s.story` est initialisé dans `loadState` **et** dans `applyImportedState` (les deux,
comme `s.conv` — sinon une vieille sauvegarde restaurée repart sans le conteneur).

### 9.3 Le taggeur travaille au niveau JAMO (non négociable)

Le passé contracté est **invisible en surface** : 했/왔/갔 ne contiennent aucun 었. Un taggeur
par sous-chaînes trouve 29 phrases au passé dans le deck ; au niveau jamo (batchim ㅆ, index 20)
il en trouve **231**. Toutes les règles fines suivent le même principe (batchim ㄴ=4, ㄹ=8, ㅂ=17 ;
familles de voyelles pour 아/어 — **ㅙ incluse**, sans quoi la contraction 되어→돼 est invisible).

**Le lexique tranche nom vs forme verbale.** C'est le mécanisme central des règles délicates :
`친구하고` (particule « avec ») vs `공부하고` (connecteur) se distinguent parce que 공부하다 est au
lexique et 친구하다 non ; `산 위에` (montagne) n'est pas un modifieur parce que 산 est au lexique ;
idem 감기 때문에, 바지만, 친구나, 시간 후에, 일 때문에. **Sans lexique, ces règles se taisent**
(conservateur) — les appelants réels le fournissent toujours.

### 9.4 Deux passes, et pourquoi

1. **Machine** (`tagStructures`) : rapide, déterministe, gratuite. ~575 phrases taggées.
2. **LLM** (`claude-opus-4-8`, sortie structurée, lots de 25) : ne renvoie que des **corrections**
   `{id, add, remove}` contre l'inventaire fermé. 106 corrections sur le dernier run.

C'est de la **compilation, pas du runtime** — cohérent avec la méthode narrative. Le jeu livré ne
fait qu'agréger des tags figés. Relancer l'outil après une vague de contenu.

⚠️ **Un lot qui échoue ne détruit plus le run** (vécu : 1 lot sur 42) : les lots perdus sont listés
en fin de course et gardent leurs tags machine. `--dry` n'écrase **jamais** `docs/grammar-data.js`
(il écrit `grammar-data.machine.js` à côté) — sinon une passe machine effacerait la version vérifiée.

### 9.5 Le profil, et le seuil qui piégeait

`grammarProfile` agrège l'état FSRS des cartes taggées : **acquise** (≥3 cartes maîtrisées, stage≥4),
**en cours**, **inconnue**. Piège corrigé : une structure que le deck ne porte que 2 fois ne pouvait
JAMAIS atteindre 3 et restait « en cours » à vie — d'où la règle « toutes maîtrisées et ≥2 » .

Sur l'état réel du 2026-07-21 : **20 structures acquises**, 10 en cours. Le narrateur reçoit les
acquises (usage libre) + **1-2 « en cours » dosées exprès** (3-4 occurrences, surlignées) — même
geste que Conversation qui recycle les 8 mots fragiles, appliqué à la grammaire.

### 9.6 Le lint est la vraie garantie

Un LLM à qui on donne 1144 mots autorisés **fuit** — toujours. La parade est côté client, pas dans
le prompt : après génération, `story_trial.mjs` vérifie **chaque lemme** (∈ vocabulaire maîtrisé ∪
i+1 déclarés ∪ noms propres ∪ mots-outils) et **chaque structure** détectée par le taggeur
(∈ acquises ∪ cibles). Les violations repartent en réparation (2 tours max), le reliquat est
annoncé honnêtement. Deux garde-fous appris en revue : le lint vérifie que le mot-à-mot **couvre**
la phrase (sinon un mot omis du `words[]` échappe au contrôle), et un lemme non-hangul est
**signalé** au lieu d'être exempté en silence.

**C'est ici que la qualité du taggeur compte le plus** : en build, le LLM corrige derrière ;
au lint, personne. Un faux positif = un rejet injuste, un faux négatif = une structure inconnue
qui passe.

### 9.7 Revue adversariale (4 lentilles, 52 défauts confirmés) — corrigés AVANT le premier commit

Les plus instructifs, tous reproduits puis verrouillés par test :

| Défaut | Cause | Fix |
|---|---|---|
| `한국에 가고 싶어요` taggé connecteur -고 | l'auxiliaire 고 싶다 absorbe le 고, comme 고 있다 (déjà exclu) | exclure 싶 suivant, et 말고 |
| `공부하고 자요` → aucun tag | l'exclusion `endsWith("하고")` visait la particule comitative mais tuait **tous** les verbes en 하다 | le lexique tranche |
| `갑니까?` taggé cause (으)니까 | 니까 est aussi la fin de toute question formelle | exiger que la syllabe d'avant ne soit ni 습 ni batchim ㅂ |
| `오늘까지` taggé proposition (으)ㄹ까요 | 늘/일/울/말 portent un batchim ㄹ | exiger 까 **finale** (suivie de 요 ou rien) |
| `다음에 또 만나요` taggé « après avoir fait » | test de sous-chaîne sans modifieur ㄴ devant | exiger un vrai modifieur (lexique) |
| `가지 말고` non détecté | **말 n'est pas 마** en hangul précomposé | comparer la syllabe sans son batchim |
| entrée NFD → zéro tag | aucune syllabe précomposée à matcher | `.normalize("NFC")` en entrée |

Nombres avant/après sur le deck : `go` 42→35, `a-juda` 44→56, `ji-maseyo` 5→18, `n-hue` 5→1,
`mod-n` 59→48. Et le LLM corrige **106** phrases au lieu de 127 — le taggeur se trompe moins.

### 9.8 L'écran, et ce que l'usage réel a appris

Lecture : une phrase par bloc ; **tap sur un mot** → le pont forme→lemme (`입었어요 ← 입다 passé
poli`), **« traduction »** → la version française, **« écouter »** → TTS ko-KR (`ttsSpeak`, coupé si
`ST.set.mute`). Les mots i+1 sont soulignés en pointillé et rappelés en bas de chapitre.

Deux choses mesurées en conditions réelles, qui ont changé le code :

1. **Un chapitre demande ~5 minutes** au modèle (plafond de 1200 mots + 14 phrases avec mot-à-mot
   complet + thinking). Le délai d'appel est donc à **10 min** et l'attente est ANNONCÉE
   (« quelques minutes ») — sans ça l'écran a l'air figé. Ne pas rabaisser le timeout sans mesurer.
2. **L'apprenant peut quitter l'écran pendant ces 5 minutes.** Le chapitre est alors quand même
   enregistré (il est écrit et payé) mais **n'est pas affiché** par-dessus l'écran courant :
   `stillHere()` teste `document.body.contains(box)` avant tout rendu.

### 9.9 Recette — corriger un chapitre ou écrire une saison 2

Les **sources** des chapitres sont versionnées dans `story/ch1.json … ch10.json` (format lisible,
un objet par chapitre). `docs/story-data.js` en est le produit compacté : **ne jamais l'éditer**.

1. **Régénérer le profil** (il n'est PAS versionné : c'est une donnée personnelle) — cloner
   `sori-data`, lire `exports/latest.json`, et écrire un `profil.json` de la forme
   `{ known:[{kr,fr}], acquired:[ids], inProgress:[ids] }` :
   croiser `state.items[id].s >= 4` avec le seed pour `known`, et
   `GRAMMAR_TAGS` × l'état FSRS via `SORI_GRAMMAR.grammarProfile` pour `acquired`/`inProgress`.
   **Supprimer `latest.json` après usage.**
2. **Éditer** le ou les `story/chN.json`.
3. **Vérifier** : `node tools/story_lint.mjs story/chN.json <profil.json>` — boucler jusqu'au
   code retour 0. Réécrire soi-même les phrases fautives ; ne jamais assouplir le lint.
4. **Assembler** : `node tools/story_build.mjs story/ch*.json --profil <profil.json>`.
   L'outil REFUSE d'écrire si un seul chapitre déborde, ou si sa structure cible n'est pas
   employée au moins 2 fois. C'est la garantie que rien de non vérifié n'atteint l'apprenant.
5. Bumper `CACHE` dans `sw.js`, committer `docs/story-data.js` **et** les sources modifiées.

⚠️ **Le lint AUTORISE la cible, il ne l'impose pas** — c'est `story_build.mjs` qui exige les
2 emplois. Toute réécriture d'un chapitre doit repasser par le build, pas seulement par le lint.

Pour une **saison 2** : choisir les cibles parmi les structures encore `inconnue`/`en-cours` du
profil du moment (les 9 de la saison 1 seront acquises d'ici là), et laisser `pure.availability`
faire le déblocage — c'est là qu'il prendra tout son sens.

### 9.10 Revue adversariale de l'écran (4 lentilles, 40 défauts confirmés)

Corrigés avant le push. Les structurants, à ne pas défaire :

| Défaut | Ce qui se passait | Correctif |
|---|---|---|
| **XSS par la réponse du modèle** | `Object.assign({n, d}, res.chapter)` laissait la réponse **écraser** `n`/`warn`, tous deux injectés en `innerHTML` sans `esc()`. La charge était persistée puis **rejouée à chaque ouverture**, dans le même `localStorage` que la clé API. | ordre inversé (`Object.assign({}, res.chapter, {n, d, warn})`) + `esc()` sur les deux. Ne jamais faire dépendre l'échappement client d'une garantie serveur (`additionalProperties:false`). |
| **Deux générations concurrentes** | `go.disabled` vivait dans la vue : quitter l'écran et revenir redonnait un bouton actif → deux appels payés, **deux chapitres portant le même numéro**, un fil cassé. | drapeau `BUSY` au niveau du **module**, et la vue reconstruite l'affiche (« un chapitre est déjà en cours »). |
| **Numérotation dérivée de `list.length`** | figée au-delà du cap de stockage, et **repartait à 1** après une restauration cloud (fil présent, chapitres absents). | `pure.nextNo(list, meta)` = max(numéros connus, `meta.lastN`) + 1 ; `lastN` persisté dans `ST.story`. |
| **Plafond de vocabulaire déclaratif** | le lint ne comparait jamais `lemma` à `form` : le modèle pouvait écrire n'importe quoi et déclarer à côté un lemme autorisé. | `formMatchesLemma` — préfixe, ou à défaut même **consonne initiale**, ce qui reste juste avec les irréguliers (맵다→매워요, 듣다→들어요, 부르다→불러요, 하다→해요). |
| **Quota localStorage** | chapitre perdu en silence, fil avancé quand même. | `storySave` renvoie `false` → message explicite, `ST.story` **non** avancé. |
| **Cache de prompt inopérant** | le point de cache était posé sur le bloc qui change à chaque chapitre ; le vocabulaire (~1100 lemmes) était dans le message utilisateur. | deux blocs système : vocabulaire (caché 1 h) **puis** règles variables. |
| **Réparation qui empire** | la dernière version était gardée même si elle violait plus de règles. | on ne remplace que si le nombre de violations **baisse**. |
| Régressions du taggeur | `지만` (« mais ») tagué « interdiction 지 마세요 » ; `말은`/`친구는` (particule de thème) pris pour des modifieurs. | `ji-maseyo` n'accepte que 마/말 (jamais 만) ; `isModN`/`mod-neun` rejettent le mot dont le radical nu est un nom du deck. |

Ajouté au passage : suppression d'un chapitre, reprise sur 429/5xx, journalisation des échecs
dans `ST.errors`, et le résumé du chapitre précédent cité comme **donnée** (pas comme consigne).

Le hors-ligne fonctionne par construction : un chapitre déjà écrit se lit sans réseau, seule la
génération demande la connexion. La clé est celle de Conversation (`convCfg().ak`, distribuée
automatiquement au téléphone via `config/conv-cfg.json` du dépôt privé) — aucune nouvelle clé.

Coût : le plafond de vocabulaire est mis en **cache 1 h** (`cache_control` sur le bloc système),
donc écrire plusieurs chapitres d'affilée ne repaie pas les ~1200 mots à chaque fois.

> ⚠️ Les deux derniers paragraphes ci-dessus décrivent la **génération en direct**, supprimée en
> v123 : ils valent comme histoire des défauts, pas comme description du code. Rien n'appelle plus
> de modèle depuis l'appareil, et le hors-ligne est total.

### 9.11 v125 — la stèle : l'écran de lecture refait

Retour user sur v124 : « j'aime l'histoire, par contre je n'aime pas la présentation, c'est vilain
là ». Le rendu d'alors était une pile de 18 blocs identiques, un **filet** sous chacun (ce qu'il a
déjà refusé deux fois), 36 minuscules boutons « traduction · écouter », et le hangul en texte de
corps **sans le halo** que porte tout le reste de l'app. Une maquette jouable a servi à trancher,
puis il a dicté la disposition ; c'est elle qui est en place.

**La forme** — une unité par écran :

| Zone | Contenu | Pourquoi |
|---|---|---|
| moitié **haute** | le coréen, en 2,05 rem, halo du thème, centré | c'est l'affiche : le texte occupe la composition |
| sous le texte | traduction puis mot-à-mot, **au toucher du texte** | les notes défilent, le coréen ne bouge ni ne rétrécit sous elles |
| milieu de la moitié **basse** | l'**écoute**, cercle au sceau, 78 px | « l'écoute est préférable, donc le bouton de répétition doit être très visible » — et il ne bouge JAMAIS, c'est un geste qu'on répète |
| au-dessus de l'écoute | le pont d'un mot touché (forme ← lemme, sens, nuance) | il occupe le vide au lieu d'un bandeau collé en bas |
| tout en **bas** | flèches ‹ › et compteur `3/18` | avancer déclenche la lecture à voix haute ; le bouton rond sert à réentendre |

Zéro filet, zéro bouton répété, deux écritures seulement. Reculer avant la première unité renvoie
au sommaire. **v126, sur retour user** : toucher un MOT révèle aussi la traduction de la phrase
entière (on cherche un mot quand on bute sur la phrase — le sens de la phrase est ce qu'on veut
d'abord), et le bouton d'écoute a perdu son cercle vermillon (« c'est violent inutilement ») : il
n'est plus qu'un signe grand et lumineux posé dans le vide. Le sommaire lui-même est un registre sans traits, titre de saison en tête, et le
**numéro d'un chapitre lu passe au vermillon** (`ST.story.lus`, affichage seul).

**Le mot-à-mot a besoin du sens français** : `tools/story_sens.mjs` fabrique `docs/story-sens.js`
depuis le deck. **22 gloses ont dû être corrigées** : ce sont
des homographes dont l'histoire emploie l'autre sens — 시 l'heure et non la ville, 개 le compteur
et non le chien, 씨 le titre et non la graine, 쓰다 écrire et non « être amer », 이 « ce » et non
« deux », 일 le travail et non « un ». Sans elles le mot-à-mot enseignait des contresens.
Relancer l'outil après toute vague de contenu ; il **sort en erreur** si un lemme n'a pas de sens.

**Trois défauts de fond corrigés au passage :**

1. **La ponctuation était perdue.** Le rendu recollait les formes avec des espaces : les points et
   les guillemets disparaissaient, deux phrases se lisaient d'affilée. `pure.decouper` reconstruit
   l'unité exactement, et **colle la ponctuation au mot** (fermante avec celui qu'elle ferme,
   ouvrante avec celui qu'elle ouvre) — sinon la ligne peut se couper juste avant et le point se
   retrouve seul en tête de la ligne suivante. Attention : deux mots peuvent se toucher **sans
   espace** (« 2년 », « 백세 개 ») ; n'absorber que de la ponctuation, jamais le mot suivant.
2. **Un chapitre ouvert pouvait se refermer.** Le profil grammatical bouge à chaque révision : deux
   structures cibles sont passées de « en cours » à « inconnue » en une nuit, ce qui reverrouillait
   des chapitres déjà lisibles. `availability` prend désormais la liste des chapitres **déjà
   ouverts** (`ST.story.ouverts`, alimentée à chaque affichage) et ne les referme jamais. Le
   calibrage sert à ouvrir, pas à fermer.
3. **Deux mots « connus » ne l'étaient pas.** 기억하다 et 이상하다 sont **mis de côté** (`sus`) au
   stade 0 depuis des semaines : ils n'auraient jamais dû passer le lint de v124. Le profil de
   validation doit lire le stade dans **l'état**, jamais celui du seed, et exclure les cartes `sus`.
   Ils sont maintenant déclarés en `new_words` (le mécanisme prévu : au plus 3 par chapitre, listés
   à l'apprenant).

**Le profil de validation d'un corpus DÉJÀ écrit** est l'union « maîtrisé aujourd'hui **ou** le jour
de l'écriture » : une rechute ordinaire (주인 est passé de 5 à 3 le matin même) ne réécrit pas une
histoire. Le profil d'**écriture** d'une saison future, lui, reste celui du jour.

⚠️ **Le thème Takbon impose `font-family:inherit` à tout `button`** (`.theme-takbon button`). Une
règle `.st-suite{font-family:…}` perd contre lui et le mot sort en myeongjo, au milieu du texte
coréen. Préfixer par le conteneur (`.st-c .st-suite`) pour passer devant. Vérifié aussi : `‹` et
`›` existent dans le sous-ensemble Caveat, **`←` et `✕` non** — ils retomberaient sur une police
système, d'où la flèche du pont dessinée en SVG.

### 9.12 v127 — la fiche d'un mot revient dans le flux (et l'audit qui l'a prouvé)

Retour user sur v126 : « tu as bien ajouté la phrase entière, mais tu as mal géré les espaces, on a
des superpositions entre la phrase entière et le mot-à-mot ». Deux causes, la seconde née de v126 :

1. **La fiche d'un mot était en `position:absolute`** (`bottom:calc(50% + 52px)` dans la moitié
   basse). Rien ne lui réservait de place : dès que l'écran raccourcissait, elle remontait sur le
   mot-à-mot de la moitié haute. Elle est maintenant **dans le flux**, au-dessus de l'écoute, dans
   une colonne — une boîte en flux ne peut recouvrir personne. Son `min-height` fixe fait que la
   fiche d'un mot à nuance et celle d'un mot sans nuance occupent la même place : le haut-parleur
   ne sautille pas d'un mot à l'autre.
2. **Le mot-à-mot était tronqué**, sous un fondu, alors que la moitié basse était vide. La moitié
   haute était figée à 52 % de l'écran, quel que soit son contenu. Elle prend désormais, notes
   ouvertes, tout ce dont le bas n'a pas besoin (`.st-c.notes`), et **défile** si l'unité est très
   longue — le fondu ne s'affiche que s'il reste vraiment du texte plus bas (mis à jour au scroll).

⚠️ Le bas garde **`flex:1` même notes ouvertes**. En lui donnant `flex:0 1 auto` j'ai cassé la page
en une capture : sur une unité courte, plus rien ne remplissait le vide et le pied (flèches,
compteur) remontait au milieu de l'écran.

Compactage, pour que les notes tiennent sans défiler : interligne du mot-à-mot 1,95 → 1,72, marges
resserrées, l'écoute passe de 92 à 76 px **quand les notes sont ouvertes seulement**, et deux
paliers de taille en plus pour le coréen (1,18 et 1,06 rem) qui ne servent que là — le texte est
déjà lu, il cède la place, mais reste entier et touchable. **Ne PAS raccourcir les gloses** pour
gagner de la place : les parenthèses sont ses discriminants de collision (« Café (le lieu) »).

**L'outil : `tools/story_layout_audit.html`.** Il ouvre les 10 chapitres, va sur chaque unité,
touche chaque mot, et vérifie par `getBoundingClientRect` qu'aucune boîte n'en recouvre une autre et
que rien n'est tronqué — 1710 combinaisons, à la taille d'écran passée en query. Il compte aussi les
unités qui demandent un défilement.

```sh
"/c/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --disable-gpu \
  --allow-file-access-from-files --force-device-scale-factor=1 --window-size=900,1000 \
  --hide-scrollbars --virtual-time-budget=25000 --dump-dom \
  "file:///C:/Users/33785/dev/sori/tools/story_layout_audit.html?audit=1&w=412&h=915"
```

Mesures : v126 = **1484 défauts** ; v127 = **0** sur 375×812, 412×915, 412×732, 393×852, 360×640.
Défilement : 3/181 unités sur 412×915, 16/181 sur 393×852, 35/181 sur 375×812 (contre 90 avant
compactage) ; 145/181 sur un vieux 360×640, où l'écran est simplement trop court.

⚠️ **Deux pièges du harnais headless**, qui donnent des chiffres faux et crédibles :
- la fenêtre Chrome n'est **pas** le viewport (zoom système, largeur minimale de fenêtre : `375`
  donnait `innerWidth` 500) → figer `width`/`height` sur `body` dans la page, pas par `--window-size` ;
- l'**animation d'entrée du thème** (`takbon-press`, `animation … both`) reste figée sur sa première
  keyframe faute de frames rendues : tous les rectangles sortaient multipliés par 1,55 et l'audit
  signalait 1710 chevauchements imaginaires. La page de test neutralise `#screen > *{animation:none}`.

### 9.13 v128 — l'œil et le mot : une seule révélation, plus de liste (retour user)

Retour user sur v127 : « le mot-à-mot reste quand on change de page. Et finalement ce n'était pas une
bonne idée ; il eut été plus simple d'avoir un bouton d'œil pour révéler la phrase, et alors soit on
a cliqué sur un mot et ça traduit le mot, soit on a cliqué sur l'œil et ça montre toute la phrase.
Ça évitera les soucis de défilement en plus. » Il a raison sur les deux points, et le second **retire
la cause racine du premier**.

Le modèle de v125-127 montrait, au toucher du texte, la traduction **plus** la liste mot-à-mot
complète (jusqu'à 21 mots). C'est cette liste qui débordait, qu'il fallait faire défiler, et dont un
résidu d'état pouvait rester. **Elle est supprimée.** À la place, une seule boîte de révélation
(`.st-reveal`) dans la moitié basse, au-dessus des gestes, qui montre **un seul contenu à la fois** :

- **l'œil** (nouveau bouton, à gauche de l'écoute) → la traduction de TOUTE la phrase ;
- **toucher un mot** → la fiche de ce mot seul (forme → lemme, sens, nuance) ;
- les deux sont **exclusifs** : montrer l'un efface l'autre. Re-toucher le même mot, ou re-cliquer
  l'œil, referme. Changer de page (`montre()` → `fermer()`) remet tout à zéro — **d'où la fin du
  bug « le mot-à-mot reste »**, vérifié par le harnais (`?stale=1`).

Comme un seul petit contenu s'affiche (jamais 21 lignes), **le défilement disparaît** : 0/181 unité
demande de défiler sur toutes les tailles modernes (375×812, 393×852, 412×732, 412×915). La
traduction rétrécit d'un cran (`ajusteReveal`, paliers 1,2 → 0,72 rem, hauteur bornée à la place
libre) plutôt que de défiler ; il ne reste que 5/181 sur un très vieux 360×640, où elle défile alors
en dernier recours (l'écran est trop court pour une longue phrase à taille lisible). L'écoute
redevient fixe à 88 px (plus de rétrécissement conditionnel). L'œil s'allume (blanc + halo) quand la
phrase est montrée. Icône œil dessinée en SVG, comme les autres (la police du thème ne l'a pas).

**Le harnais a suivi le modèle** : il teste maintenant les **deux chemins** (œil et chaque mot),
vérifie que `.st-reveal` ne recouvre ni les gestes ni le pied et n'est pas tronquée, et ajoute
`?stale=1` qui prouve qu'aucune révélation ne survit à un changement de page. `getBoundingClientRect`
sur `.st-w` en headless : la boîte existe même quand un parent a un `transform`, mais rester sur le
piège §9.12 (neutraliser l'animation d'entrée).
