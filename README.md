# Galerie Baugier · maquette « Cimaise blanche »

Maquette du site de Marcel Baugier, peintre abstrait, et de son atelier-galerie de Barjols (207 rue des Tanneurs).
Adresse prévue : https://galerie-baugier-maquette.vercel.app

Site statique (HTML, CSS, JavaScript), sans étape de construction : les pages sont générées depuis `donnees/` et `source/` par `node outils/generer.mjs`, puis livrées toutes prêtes.

## Pages

- **Accueil** : la dernière toile (N°1388) au mur ; le moment « Les toiles contre le mur » ; Jean Vautrin ; les toiles de 2023-2024 ; l'atelier des Tanneurs ; du Louvre à Barjols ; venir voir les toiles.
- **Œuvres** : les 113 œuvres du site actuel, filtrables par période et par support (filtres gardés dans l'adresse), visionneuse au clavier et au doigt, « Voir au mur » à l'échelle, « Demander cette œuvre ».
- **L'atelier** : la salle en plein cadre, l'histoire de la tannerie, la galerie, l'accès et les temps de trajet.
- **Parcours** : biographie en frise, textes critiques, expositions.
- **Contact** : formulaire simulé, prérempli avec l'œuvre demandée (`/contact?oeuvre=n1368`).
- **404**.

## Ce que le client doit fournir (à compléter)

- Mentions légales : éditeur (nom, adresse, SIRET ou statut), directeur de la publication.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse de la politique de confidentialité de Vercel).
- Politique de confidentialité (formulaire de contact).
- Crédit de l'illustration générée par IA : le salon de « Voir au mur » (page Œuvres). Garder la mention « Illustration générée » sur le site final.

## Retiré ou remplacé faute d'information

- **Horaires** : aucun sur le site actuel. Affiché : « ouvert toute l'année, tous les jours, selon l'office de tourisme Provence Verte & Verdon » et « un appel avant de venir est le plus sûr ». Donner des horaires précis s'il y en a.
- **Prix** : aucun. Affiché : « Prix sur demande ».
- **Cartels incomplets** (pages Œuvres et accueil) : les 21 œuvres des années 1980 n'ont ni numéro, ni support, ni format, ni année ; 8 œuvres des années 1990 et 3 des années 2000 n'ont pas de numéro sur leur photo ; N°258 sans support, format ni année. Fournir les cartels (numéro, support, format, année) et les unités (cm) à confirmer.
- **Titres des œuvres** : aucun sur le site, les œuvres sont désignées par leur numéro.
- **Dates des expositions** : seules trois sont données (Garessio 1988, Salon d'Automne 1989, Biennale de Florence 2003). Compléter les autres.
- **Auteur du premier texte critique** de l'accueil actuel : non signé, présenté comme « texte de présentation du site de l'artiste ». Le nommer s'il est connu.
- **Photos** : celle de la façade des tanneries fait 800 px (affichée en petit) ; une photo plus grande de la rue des Tanneurs et de l'entrée serait bienvenue. Photos des terres cuites polychromes et des sérigraphies : aucune pour l'instant.
- **Réseaux sociaux** : les liens Facebook et Twitter du site actuel mènent aux comptes de Wix France ; aucun n'est repris. Donner les vraies adresses (Instagram baugierm…, Facebook).

## Incohérences relevées sur le site actuel

- Téléphone affiché « +33 6 30 18 49 » sur la page Contact (il manque des chiffres) ; l'office de tourisme donne 06 30 18 15 49, repris ici.
- Cartels en noms de fichiers (« PAPIEER », « PAPIERR »), doublons de N°1380, 1381 et 1383 dans la galerie 2010.
- Titre d'onglet « online-photos Copier » sur les pages des décennies.

## Mise en ligne définitive : à retirer

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Formulaire de contact simulé (à brancher sur un vrai service).
- Mentions « à compléter » du pied de page, une fois les pages légales écrites.

À garder : la mention « Illustration générée » sur l'image du salon.

## Commandes

- `node outils/generer.mjs` : régénérer les pages après une modification de `donnees/` ou `source/`.
- `node _audit/audit.mjs` : audit standard ; `--complet` pour l'audit complet.
