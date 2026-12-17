# Rapport d’audit

Projet : `baugier-maquette` · 17/12/2026 14:49:45 · 16 min · 6 page(s) · audit standard

## Résumé

- Statut : **27 échec(s)**
- Passe : `20261217-143345-standard` · version ?v=1
- Échecs : **27**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (14), liens vers la page en cours (5), changements de hauteur (3), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (10), souris immobile (1), vitesse (5), captures (1)

## Échecs

### premier écran : bouton principal hors de l’écran (3)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(2) > p.hero-actions:nth-of-type(2) > a.bouton « Voir les œuvres » _(320×568 normal, 320×568 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div:nth-of-type(1) > p:nth-of-type(2) > a.bouton « Revenir à l’accueil » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/parcours` — section#debut > div.pa-tete-texte > p.pa-tete-actions:nth-of-type(3) > a.bouton « Voir les expositions » _(1366×768 sansJs)_

### zone tactile sous 44 px (2)

- **zone tactile sous 44 px** — `/` — section#vautrin > p.vautrin-lien > a « Lire les textes critiques » — 181 × 22 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/atelier` — section#galerie > p.conteneur.at-video > a « Visiter l’atelier en vidéo, sur Instagram » — 282 × 21 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### textes qui se chevauchent (3)

- **textes qui se chevauchent** — `/` — section#atelier > div.atelier-bloc-texte > p:nth-of-type(1) « Construit en 1985 par l’artiste dans une salle des » — avec dl.atelier-chiffres > div:nth-of-type(1) > dt.atelier-annee > span « 1985 » _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **textes qui se chevauchent** — `/` — dl.atelier-chiffres > div:nth-of-type(1) > dt.atelier-annee > span « 1985 » — avec div.atelier-bloc-texte > dl.atelier-chiffres > div:nth-of-type(1) > dd « construit par l’artiste » _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/parcours` — section#debut > div.pa-tete-texte > h1.pa-titre > span.pa-ligne:nth-of-type(1) « Né à Barjols » — avec section#debut > div.pa-tete-texte > h1.pa-titre > span.pa-ligne.pa-ligne--italique:nth-of-type(2) « en 1946 » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### image non chargée (2)

- **image non chargée** — `/contact` — section#debut > form.formulaire.ct-form > div.ct-vignette:nth-of-type(1) > img _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **image non chargée** — `/oeuvres` — div.visionneuse > div.vis-scene:nth-of-type(1) > figure.vis-figure > img _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/parcours` — section#debut > div.pa-tete-texte > p.pa-tete-actions:nth-of-type(3) > span.pa-info « Professeur certifié d’arts plastiques dès 1971 » _(1366×768 sansJs)_

### débordement horizontal (1)

- **débordement horizontal** — `/contact` — page large de 804 px — largeurs : 800 px _(balayage 320–1920 normal)_

### ouverture : élément qui apparaît puis disparaît (1)

- **ouverture : élément qui apparaît puis disparaît** — `/oeuvres` — a.oe-periode > span.oe-periode-pile > img _(1366×768 film, 390×844 film)_

### transition : élément qui apparaît puis disparaît (3)

- **transition : élément qui apparaît puis disparaît** — `/ → /oeuvres` — a.oe-periode > span.oe-periode-pile > img _(1366×768 film, 390×844 film)_
- **transition : élément qui apparaît puis disparaît** — `/atelier → /oeuvres` — a.oe-periode > span.oe-periode-pile > img _(1366×768 film, 390×844 film)_
- **transition : élément qui apparaît puis disparaît** — `/parcours → /oeuvres` — a.oe-periode > span.oe-periode-pile > img _(1366×768 film, 390×844 film)_

### lien profond (9)

- **lien profond** — `/ → /oeuvres#n1388` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /oeuvres#n1385` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /oeuvres#n1385` — section cachée sous l'en-tête (17 px) _(390×844 lien profond)_
- **lien profond** — `/ → /oeuvres#n1383` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /oeuvres#n1382` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /oeuvres#n1381` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /oeuvres#n1380` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /oeuvres#n1370` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /oeuvres#n1375` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/parcours` — section#debut.pa-tete — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

### effet du plan absent (1)

- **effet du plan absent** — « visionneuse » : aucun élément data-effet="visionneuse"

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `parcours.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(2) > p.hero-actions:nth-of-type(2) > span.hero-info « Atelier ouvert toute l’année · Barjols (Var) » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/parcours` — section#debut > div.pa-tete-texte > p.pa-tete-actions:nth-of-type(3) > span.pa-info « Professeur certifié d’arts plastiques dès 1971 » _(844×390 normal)_

### section sans visuel (10)

- **section sans visuel** — `/` — section#vautrin « « Il est un peu le Matisse de l’abstraction. » Mar » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#parcours « Du Louvre à Barjols 1967-1970 Études d’arts plasti » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#venir « Voir les toiles en vrai L’atelier-galerie est ouve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Venir à l’atelier 207 rue des Tanneurs 83670 Barjo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/oeuvres` — section#acheter « Acquérir une toile À l’atelier Les toiles se voien » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/oeuvres` — section#debut « Œuvres Demander une œuvre Prix sur demande Années  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/parcours` — section#frise « De Barjols au Louvre, et retour 1946 Naissance à B » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/parcours` — section#critiques « Ce qu’on en a écrit « Suivant le mot de Delacroix, » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/parcours` — section#expositions « Expositions 1988 Garessio (Italie) 1989 Salon d’Au » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/parcours` — section#suite « Les toiles se voient en vrai, à Barjols. Voir les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### au retour avant, élément qui réapparaît en s’animant (1)

- **au retour avant, élément qui réapparaît en s’animant** — `/oeuvres` — a.oe-periode > span.oe-periode-pile > img _(1366×768 retour avant, 390×844 retour avant)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/oeuvres` — adresse non mise à jour ( au lieu de #grille)

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 26 min de travail pour 95 min de budget, 7 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /oeuvres, /parcours.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2646 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /atelier (1366×768) : 2560 ms depuis le premier octet
- Ouverture /oeuvres (1366×768) : 2556 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2610 ms depuis le premier octet
- Ouverture / (390×844) : 2632 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2597 ms depuis le premier octet
- film de l'ouverture /atelier 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /oeuvres (390×844) : 2529 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2597 ms depuis le premier octet
- film de l'ouverture /parcours 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 338 images d’intro, 11 de voile et 145 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /oeuvres : aucun effet ScrollTrigger, rien à recalculer.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /oeuvres : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 554, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 199, tâche la plus longue 0 ms
- Fluidité /oeuvres 1366×768 (molette) : 1 % d'images lentes sur 614, tâche la plus longue 124 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 234, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1377, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
- Fluidité /oeuvres 390×844 (doigt) : 0 % d'images lentes sur 1439, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /atelier 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /oeuvres 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /parcours 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /atelier 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /oeuvres 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /parcours 390×844 : 4 section(s) sur 5 bougent au défilement
- Vitesse / : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /oeuvres : 0.77 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films,parcours,mouvement
```
