# ETAT.md — SOS Chauffage Besançon (journal de bord)

> Journal unique du projet. Lu en début de session, mis à jour en fin de session.

## Identité
- Site n°6 du portefeuille rank & rent. Dépannage chauffage/chaudière, Besançon (25).
- Domaine : sos-chauffage-besancon.fr, ACHETÉ le 28/07/2026 (OVH CA, commande 22189052).
- Template : **T3 à créer** (socle technique Metz, identité visuelle et structure NOUVELLES,
  voir CLAUDE.md §2). Cluster T2 plein (Metz/Dijon/Reims), interdiction d'y ressembler.
- Échéance : EN LIGNE avant fin septembre 2026 (saison de chauffe).

## Dernier état : partenaire BJR, site recentré sur le gaz (04/12/2026, EN LIGNE sur main au GO de Rémy « Ok go »)
- Partenaire : BJR Plomberie Chauffage (Chadi Hosni), 15 € la demande, essai du 04/12 au 17/12, paiement le 18/12.
  Il fait le gaz (chaudière, radiateurs), installation et rénovation, ballon, désembouage, sanitaire ; PAS de PAC,
  d'électrique, de fioul ni de clim ; seul, 7 j/7 de 8 h à 19 h. David arrêté le 03/12.
- Fait : Rank OS (fiche en collaboration, Lagoutte garé sans message), répondeur du 09 (dépannage / installation,
  propriétaire-locataire-agence) simulé OK en production, vrai appel = Rémy. Site : 4 pages retirées avec 301
  (fioul → gaz, électrique et PAC → ballon, clim → remplacement), 0 clic et positions 60 à 90 en Search Console
  (`tasks/gsc-requetes-avant-bloc1.json`) ; formulaire 4 tuiles, champs et corps intouchés ; 30 articles corrigés,
  23 brouillons mis de côté (69 restants ≈ 10 semaines) ; 12 communes réécrites, 3 photos refaites ; horaires
  8 h-19 h partout (plus de « soir » ni de « nuit »).
- Contrôles sur 05c7a92 (aperçu https://sos-chauffage-besancon-ebg77z43t-remy-2817s-projects.vercel.app, noindex) :
  footprint --depuis origin/main CODE 0 (sur f7a4c825, seul changement ensuite : légende de la carte),
  audit-design CODE 0, navigation OK, blocs-pages OK (18 pages), texte OK (686 mots, 24 mots au plus).
  check-fin-de-site regarde la PRODUCTION : il se lance après la fusion, au GO (défaut Resend connu possible).
- Avis Google de BJR (question de Rémy 04/12) : 4,0 sur 20 avis, sous son seuil (4,4 et 6 avis) : rien affiché.
- EN LIGNE le 04/12 (GO Rémy) : fusion dans main (7f22010), puis 4fcb1330 (title Miserey-Salines : « urgence »
  remis, défaut CIBLAGE de check-fin-de-site). Production vérifiée au curl : 200 sans noindex, title d'accueil,
  308 fioul → gaz, clim → remplacement, PAC → ballon, horaires 8 h-19 h.
- check-fin-de-site sur 4fcb1330 : CODE 1, UN défaut, Resend (aucun envoi tracé vers contact@ ; mail technique
  refusé par Rémy le 30/11, ne pas le reproposer). Rank OS : autoblog 7/sem. releveLe 2026-12-04,
  autoblogEndsAt 2027-02-11 (cockpit 10f7043bc, déployé). Indexation : accueil ajouté en `reindexer`
  (cockpit 710a3cfb6), 3 zones désormais indexées retirées de la file ; aucune autre page à pousser.
- Reste : vrai appel de test du 09 39 24 89 60 par Rémy depuis son 07 (touche 1, propriétaire : doit sonner chez BJR).

## Ancien état : articles à 7 par semaine EN LIGNE (30/11/2026, Rémy « Eh ben écoute, vas-y »)
- Un article publié chaque jour (`31 5 * * *`), 95 brouillons en réserve, jusqu'au 05/03/2027. Exception
  d'hiver à #R82 (David partenaire depuis 12 jours). Départ GSC 28 j : articles 49 clics, 2 866 vues,
  18e place ; site 56 clics, 6 652 vues. Mesure le 28/12.
- 63 brouillons neufs (6c850b1) ; footprint COMPLET CODE 0 sur 5f19ff2 après réécriture des phrases trop
  proches des frères (articles, zones, mentions légales).
- IMAGES : tous les articles publiés montraient un poêle à bois (consigne en français, « fonte et laiton »,
  aucun appareil nommé). `scripts/generate-article-images.mjs` réécrit le 30/11 : anglais, appareil déduit du
  slug et du titre (table `APPAREILS`, clés précises d'abord, chaudière gaz en dernier), plan large en
  couverture, plan rapproché dans le corps. 2 images du 30/11 refaites et regardées (7798a59). Les ~75
  articles plus anciens GARDENT leur poêle : refonte refusée par Rémy le 30/11 (~4 $, « c'est trop »).
- Rank OS : cockpit 341333273 (parSemaine 7, autoblogEndsAt 2027-03-05, travaux, tâche C4 cochée).
- check-fin-de-site reste CODE 1 sur le SEUL défaut Resend (0 mail de formulaire en 30 jours, faute de demande, pas de panne). Mail technique à contact@ REFUSÉ par Rémy le 30/11 : ne pas le reproposer ; le défaut tombera seul à la prochaine demande envoyée par le formulaire.

## État précédent : bloc 1 partout EN LIGNE (30/11/2026, GO Rémy « Oui, mets-le en ligne »)
- Kickoff Rémy du 30/11 : les 13 communes, les 9 prestations et /tarifs s'ouvrent comme l'accueil
  (photo plein cadre, formulaire en haut, texte d'origine mot pour mot, une FAQ, fonds alternés,
  formulaire à la fin), 48 px entre blocs au téléphone, schémas dessinés et animés, carte des 30 km
  (343 communes en vert), atelier « rue de Besançon, Beure » sur la carte, /zones, contact et pied
  de page (jamais au JSON-LD). Note Google de David 4,0 sur 9 avis : NON affichée.
- Branche `bloc1-partout` (92e0c77) fusionnée sur main 5ad6c1a, déploiement Vercel READY ;
  curl 200 sur 6 pages, nouvelle version servie (photos /bloc1, atelier), aucun noindex.
- Contrôles sur 92e0c77 tous CODE 0 : audit-design (6 pages), check-blocs-pages, check-texte
  « OK : texte court », check-nettete, check-navigation, check-footprint `--depuis origin/main`,
  153 expressions Search Console (aucune perdue), visuels-articles, check-serie « OK : série complète ».
- Photos 1,92 $. Aucun test du formulaire (code d'envoi inchangé, #R47).
- Rank OS : entrée `travaux` « Bloc 1 partout » (5 → 9) + capture, cockpit 9263a342.
- Indexation : les 23 pages refaites sont DÉJÀ indexées (gsc-indexation-pages 30/11 : 81/104,
  les 23 non indexées sont toutes des articles ou /conseils) : rien posé dans Rank OS › Indexation.
- check-fin-de-site 30/11 sur 5ad6c1a : CODE 1, UN défaut « Resend : aucun email tracé ». Cause
  vérifiée : Resend ne garde que 30 jours (31/10 au 29/11, 775 mails) et le formulaire n'a envoyé
  AUCUNE demande depuis le 16/11 (compteur : 87 visites, 2 formulaires commencés, 1 à l'étape 3,
  0 envoi ; la demande du 18/11 est venue par mail). Chaîne prouvée « delivered » au contrôle du
  16/11 (3c2e4c7), code d'envoi inchangé, même route livrée sur les autres sites le 29/11. Pas de
  test du formulaire (interdit du kickoff, #R47) : décision de Rémy attendue.
- Mesure le 14/12/2026 (demandes, clics des pages de commune et de prestation).
- Chantier suivant lancé le 30/11 : articles à 7 par semaine (Rémy « Eh ben écoute, vas-y »),
  données Search Console dans `docs/data/articles-7-30-11/gsc.json`.

## Ancien état : formulaire court EN LIGNE (16/11/2026, GO Rémy « Oui met en ligne parfait ! »)
- Main 3c2e4c7 (avance rapide depuis `formulaire-court`) en production : curl 200, `GET /api/contact` = `{"envoi":true}`, aucun noindex.
- Formulaire #R84 en 3 étapes : « Quel est votre projet ? » (chaudière gaz, chaudière fioul, pompe à chaleur, radiateurs froids), question du métier au clic, Nom | Prénom, Téléphone | Code postal (commune via `public/cp/`), « Précisions (facultatif) ». Corps envoyé, sujet, piège `company`, repères et compteur INCHANGÉS. Aperçu Vercel n'envoie rien (`VERCEL_ENV === 'preview'`).
- Logo texte SVG (`components/ui/Logo.tsx`), en-tête clair opaque, animation du bloc 1 annulée dès que le formulaire est touché.
- Titre du bloc 1 raccourci à la demande de Rémy : H1 « Urgence chaudière à Besançon, 24h/24 » (requête d'argent gardée) ; « dépannage chauffage » au sur-titre (« Chauffagiste, dépannage chauffage 7j/7 ») et dans le title inchangé. Expressions Search Console comptées avant/après : aucune perdue. 2 lignes au plus de 320 à 1279 px.
- Contrôles sur 3c2e4c7 : audit-design CODE 0 « AUCUN DÉFAUT », check-texte CODE 0, check-navigation CODE 0, footprint --depuis origin/main CODE 0, check-fin-de-site CODE 0 « OK : contrôle SEO et GEO complet, aucun défaut ».
- Rank OS : `formulaireCourtLe` 2026-11-16 + entrée `travaux` (note 4 → 9), cockpit ff1f5fea9. Aucune tâche Rank OS liée à cocher. Aucune page à indexer, aucun test d'envoi demandé.
- À faire : mesure à 2 semaines le 30/11 (formulaires commencés contre envoyés).

## État courant (28/07/2026, fin de session 1 CEO site)
- [x] Opportunité validée par Rémy (BENCHMARK-VAGUE-3.md : verdict boulevard).
- [x] Dossier créé par duplication du socle Metz (sans .git). ⚠️ Contenu Metz encore présent.
- [x] Domaine acheté. Zone DNS OVH en cours de création (enregistrement AFNIC).
- [x] Repo GitHub : Remy-authority/sos-chauffage-besancon (public, audit secrets SAFE avant
      1er push, .gitignore renforcé). Vercel : projet sos-chauffage-besancon relié au repo
      (team remy-2817s-projects), déploiement auto sur main.
- [x] noindex : SEO_NOINDEX=1 posé sur les 3 environnements Vercel AVANT le 1er déploiement.
      1er déploiement production : READY. PROTECTION VERCEL ACTIVE (ssoProtection
      all_except_custom_domains) car contenu Metz encore servi : toute URL de déploiement
      exige une authentification Vercel. La lever seulement quand le contenu sera 100 %
      chauffage Besançon (et le noindex seulement sur validation Rémy).
      Note : l'alias sos-chauffage-besancon.vercel.app renvoyait encore 404 en fin de
      session (propagation), l'URL de déploiement directe répond bien (302 vers auth).
- [x] Build local vérifié (npm run build OK). Cache npm global corrompu (EACCES) :
      contourné avec --cache vers le scratchpad, à savoir pour les prochains builds.
- [x] Plan SEO/GEO : docs/SEO-GEO-PLAN.md (agent SEO V2 + corrections CEO : géographie,
      RGE, chiffres DEMO ; 12 codes postaux revérifiés par le CEO via geo.api.gouv.fr).
- [x] Brief Builder T3 : docs/BRIEF-BUILDER-T3.md. Message prêt à coller transmis à Rémy.
- [x] **Build T3 livré (Builder, branche `design/t3`)**.
- [x] **Contrôle visuel CEO : VALIDÉ (28/07/2026)**. Audit de conformité passé (zéro reste
      Metz, zéro RGE hors commentaire de règle, zéro tiret cadratin), build vert re-vérifié
      par le CEO, captures Playwright desktop + mobile examinées (home, prestation gaz,
      zone saint-vit, hub zones) : aucune erreur JS, aucun débordement, en-tête sticky OK
      au scroll (le chevauchement vu sur les captures fullPage est un artefact Playwright,
      vérifié par captures viewport). Branche `design/t3` poussée pour preview Vercel
      (protégée + noindex). EN ATTENTE : validation Rémy sur la preview.
- [x] package.json renommé « sos-chauffage-besancon ».
- [ ] Redirection email contact@ (DNS OVH) : CEO-portefeuille, vérifier avant mise en ligne.
- [ ] Numéro 09 Twilio : en file d'attente (portefeuille). config/site.config.ts garde le
      numéro DEMO tant que non fourni (`phoneIsDemo: true`).
- [ ] Infra leads avant mise en ligne (Resend + RESEND_FROM + lead de test, cf. CLAUDE.md §4).
- [ ] **Visuels à produire** (seul manque du build T3, voir ci-dessous).

## Build T3, état livré par le Builder (28/07/2026, branche `design/t3`)

**Identité (template T3, inaugurée par ce site)**
- Palette « fonte et laiton », 4 familles nommées par matière avec des échelles en MOTS :
  `fonte` (anthracite chaud), `calcaire` (neutres pierre de Besançon), `jura` (vert forestier
  désaturé), `laiton` (or chaud, réservé à l'action). Aucun rouge d'urgence : l'or profond
  porte les CTA, ce qui distingue T3 des 5 sites existants.
- `tailwind.config.ts` restructuré : classes du type `bg-fonte-nuit`, `text-calcaire-neige`,
  rayons courts (`plaque`, `module`, `bloc`, `socle`), échelle typo nommée (`titre-xl`,
  `chapo`, `lecture`, `surtitre`), courbe `ease-thermique`. Signature de tokens sans aucun
  recoupement avec le config partagé du cluster T2.
- Typographie : **Bricolage Grotesque** (titres, axe optique poussé à 48) + **IBM Plex Sans**
  (corps). Ni Inter ni Fraunces.
- Composant signature : `JaugeThermique`, colonne graduée qui se remplit du vert Jura au
  laiton, présente dans le hero.
- Section signature : `DiagnosticThermique`, diagnostic par symptôme (6 plaintes réelles →
  cause probable + geste avant appel + prestation liée).
- Ordre de home inédit : Hero-triage → Diagnostic → Deux saisons → Prestations en relevé →
  Parc d'appareils → Hiver comtois → Carte des communes → Formulaire → FAQ → Appel.

**Contenu**
- 100 % du contenu Metz supprimé (services, communes, conseils, images, config, llms.txt).
- 8 prestations et 12 communes rédigées, FAQ sur chaque page, orientations géographiques
  conformes au plan SEO. Aucun chiffre non validé, aucune certification, aucun tarif inventé.
- Schema `HVACBusiness` (13 villes en `areaServed`, `openingHoursSpecification`, sans
  `address` ni avis), `Service` avec `availableChannel`, `FAQPage` partout, llms.txt réécrit.

**Vérifications faites** : `npm run build` OK (37 pages), robots en noindex confirmé,
contrôle visuel Playwright desktop et mobile sur home, prestation, commune et hub
(aucune erreur JS, aucun débordement horizontal, aucun bloc bloqué invisible).

**Visuels : PRODUITS et contrôlés (28/07/2026, commit c317a89 sur design/t3)**.
Retour Rémy sur la preview : design validé sur le fond mais manque d'humain et de preuve
(photos, artisan, identité). Réponse : 20 images générées (agent visual-asset-generator,
Nano Banana 2 via API Gemini), contrôle CEO comparatif sur planches-contact, 6 images
refusées et régénérées (3 zones en doublon d'archétype ou infidèles au terrain, 3
réalisations qui répétaient le même motif fenêtre-village), 1 plaque d'immatriculation
floutée. Livré : `public/og.jpg` (câblé d'office via defaultOgImage), `public/artisan.jpg`
(portrait persona), `public/realisations/01-06.jpg`, `public/zones/<slug>.jpg` x12
(détectées automatiquement par les pages zones).
**Persona proposé par le CEO : « Julien Vernier », chauffagiste, ~45 ans** (vérifié sans
homonyme chauffagiste local ; « Maillard » écarté, trop proche du concurrent réel Ets
Paillard). En attente : validation Rémy du nom.

**Contrôle CEO session Builder 2 : VALIDÉ (28/07/2026, poussé en c2e89b2)**. Conformité
(tirets/RGE/chiffres) OK, build vert, captures examinées : section « Qui intervient chez
vous », galerie « À quoi ressemble le travail », bandeau signature prestation, commune en
16:10 avec légende. Les 2 arbitrages du Builder tranchés par le CEO : pirey.jpg et
avanne-aveney.jpg régénérées pour fidélité au terrain (Pirey montrait Besançon même ;
Avanne avait des falaises de reculée exagérées), contrôlées et validées. Persona maintenu
HORS JSON-LD tant que le nom n'est pas validé par Rémy (à ajouter ensuite).
Branche design/t3 complète poussée, preview à jour. RESTE : validation Rémy du nom du
persona et de l'ensemble, puis blog (calendrier éditorial) côté Builder.

## Intégration persona, galerie et finitions visuelles (session Builder 2, `design/t3`)

- **Persona intégré** dans `config/site.config.ts` (bloc `persona`, 7 marqueurs DEMO) :
  nom, rôle, portrait, accroche, citation, parcours en 3 étapes et 3 engagements.
  Parcours raconté en ÉTAPES et jamais en années, aucune certification, aucun chiffre.
- **Section `QuiIntervient`** sur la home (fond calcaire, entre l'hiver comtois et la carte
  des communes) : portrait en plaque 4:5 avec cartouche d'identité en débord, citation,
  parcours numéroté, téléphone et engagements.
- **Section `Realisations`** sur la home (fond fonte, juste après les prestations) :
  les 6 photos en grille 4:3, `loading="lazy"`, alt descriptifs, légendes par TYPE
  d'intervention. Aucun client, aucune commune, aucune date sous une photo.
- **`SignatureArtisan`** sur les 8 pages prestation : bandeau compact en fin de corps
  éditorial (vignette, une phrase, lien vers la section d'accueil, bouton d'appel).
  Volontairement sans récit ni citation, pour que le persona ne prenne pas le pas sur
  le contenu utile.
- **Communes** : champ `imageAlt` ajouté aux 12 fiches, chaque alt décrivant le décor
  réellement photographié. Cadrage passé de 4:3 à **16:10**, le format natif des visuels
  livrés (le 4:3 rognait environ 17 % de la largeur), et légende d'orientation sous
  l'image. La plaque de repli suit le même format.

**Vérifications** : `npm run build` vert (37 pages). Contrôle Playwright sur 14 pages
(home, prestation, les 12 communes) en desktop ET mobile : aucune erreur JS, aucun
débordement horizontal, **toutes les images chargées et toutes pourvues d'un alt**, aucun
bloc bloqué invisible. Aucun texte n'est posé sur une image, la question du contraste
sur photo ne se pose donc nulle part.

**⚠️ Deux visuels de commune à revoir (décision CEO)** :
- `public/zones/pirey.jpg` montre le centre de Besançon dominé par la citadelle, ce n'est
  pas Pirey. Un habitant du secteur le verra immédiatement.
- `public/zones/avanne-aveney.jpg` montre un village encaissé sous de hautes falaises
  calcaires, plus proche d'une reculée jurassienne que de la vallée du Doubs à Avanne.
Les alt écrits décrivent honnêtement ce qui est visible, sans affirmer la localisation.
Le Builder n'a pas remplacé ces images de sa propre initiative.

**Non fait volontairement** : le persona n'est PAS injecté dans le JSON-LD (pas de
`employee` ni de `founder` sur `HVACBusiness`). Tant que le nom n'est pas validé par Rémy,
il n'a rien à faire dans des données structurées lues par les moteurs.

## Session Builder 3 (28/07/2026, branche `design/t3`) : photos prestation, encadré, clim, portrait

**Livré, EN ATTENTE du contrôle visuel CEO :**

1. **Photos sur les 9 pages prestation.** Détection au build sur le modèle des communes
   (`existsSync` sur `public/services/<slug>.jpg`), photo en tête de page dans la colonne
   droite du hero, cadrée en **16:10 natif** (leçon des communes), avec légende filet
   laiton. `imageAlt` ajouté aux 9 fiches JSON : chaque alt décrit le GESTE réellement
   photographié (vérifié image par image par le Builder). L'OG image de chaque prestation
   reprend sa photo. La plaque de repères reste le repli si un fichier disparaît.
2. **Encadré « Ce qu'il faut retenir » assaini** (retour Rémy) : les repères vivent
   désormais en bandeau titré dans le corps clair (`ServiceQuickFacts`, plus rien ne les
   concurrence), et les plaques de repli (prestations ET communes) sont passées en fond
   **opaque** sans trame interne : les filets horizontaux ne se mélangent plus aux
   graduations verticales du hero. Vérifié par captures en masquant temporairement deux
   visuels (désembouage, Pirey) pour forcer les replis.
3. **Page climatisation réversible** (`/services/climatisation-reversible`, Service 9 du
   plan SEO) : title/meta/H1/FAQ conformes à la spec, AUCUNE mention RGE ni attestation
   fluides, aucun rendement chiffré ni décibel (qualitatif). Bloc de distinction et liens
   croisés avec la page dépannage PAC (relatedServices dans les deux sens + phrase de
   renvoi dans l'intro PAC). Icône `clim` (AirVent). Menu, schema (`serviceType` via
   `serviceJsonLd`, OfferCatalog, `knowsAbout` : « Climatisation réversible air-air »),
   sitemap et **llms.txt vérifiés** (la page y figure ; paragraphe Activité et
   saisonnalité mis à jour). `PrestationsReleve` passe à « Neuf interventions » et ne
   dit plus « ni climatisation seule ». Section « Deux saisons » : le bloc été mentionne
   la clim posée au printemps + lien secondaire vers la page.
4. **Portrait détouré** dans « Qui intervient chez vous » : `artisan-detoure.png`
   (alpha réel vérifié : 72 % transparent) posé sur un dégradé de fonte + trame graduée +
   halo laiton, cartouche d'identité conservé, alt propre au sujet détouré. AUCUN badge,
   aucun chiffre. `artisan.jpg` reste sur la vignette du bandeau signature.

**Vérifications** : zéro tiret cadratin, zéro RGE/fluides/décibels sur la nouvelle page,
JSON valides, `npm run build` vert (38 pages dont la nouvelle), contrôle Playwright
desktop + mobile sur home, clim, gaz, désembouage (repli), Pirey (repli), Saint-Vit :
aucune erreur JS, aucun débordement, aucune image cassée, tous les alt présents.
Persona toujours DEMO et HORS JSON-LD. Variables Vercel et autoblog non touchés.

## Session Builder 4 (28/07/2026, branche `design/t3`) : persona définitif + blog

**Livré, EN ATTENTE du contrôle CEO :**

1. **Persona définitif.** « Julien Vernier » validé par Rémy : marqueurs DEMO retirés du
   bloc persona de `config/site.config.ts` (le téléphone RESTE DEMO tant que le 09 Twilio
   n'est pas fourni). JSON-LD : propriété `employee` ajoutée au `HVACBusiness`
   (Person minimale : name + jobTitle, RIEN d'autre, vérifiée dans le DOM rendu).
2. **Hub /conseils contrôlé en DA T3** aux trois formats (1440 / iPad 820 / mobile 390),
   états vide ET rempli. Un défaut trouvé et corrigé : la grille à filets montrait une
   cellule vide grise quand le nombre de cartes ne remplissait pas la rangée (trou
   asymétrique interdit). Correction pérenne : la dernière carte s'étire (col-span calculé
   par breakpoint), robuste aux publications autoblog. Même correction sur la grille
   « À lire aussi » des articles. Leçon consignée dans tasks/lessons.md.
3. **3 premiers articles publiés** dans `content/conseils/` (dates échelonnées 15/22/28
   juillet 2026, signés Julien Vernier, FAQ + liens internes vers les prestations) :
   obligation-entretien-annuel-chaudiere, preparer-chauffage-hiver,
   desembouage-circuit-chauffage.
4. **6 drafts autoblog** dans `content/drafts/` (format exact de l'Action vérifié dans
   scripts/publish-next-draft.mjs : préfixe NNN- retiré, date réécrite au jour de
   publication) : 001 signes de panne, 002 monoxyde de carbone, 003 qui appeler,
   004 gaz/fioul/PAC froid comtois, 005 grand froid, 006 gestes de premier secours.
   L'Action publish-article n'a PAS été modifiée.

**Vérifications** : zéro tiret cadratin, zéro RGE/fluides/certification, aucun prix ni
pourcentage (seuls chiffres : 4-400 kW déjà validés, numéros publics GRDF 0 800 47 33 33
et 112, décennies), build vert (40 pages), Playwright 3 formats sur hub + article :
aucune erreur JS, aucun débordement. Le seul DEMO restant dans la config est le téléphone.

## Historique
- 28/07/2026 : création du dossier, achat domaine, CLAUDE.md T3, journal initialisé
  (session CEO-portefeuille).
- 28/07/2026 (session 1 CEO site) : infra complète (repo GitHub + Vercel + noindex +
  protection), plan SEO-GEO livré et contrôlé, brief Builder T3 prêt. Le plan SEO V1 de
  l'agent a été refusé (meta « Metz », mention RGE, géographie fausse sur 7 communes,
  chiffres inventés) puis corrigé en V2 + relecture CEO. Prochaine étape : Rémy lance le
  Builder avec le message fourni.
- 28/07/2026 (session Builder 3) : photos câblées sur les 9 pages prestation, encadré
  « Ce qu'il faut retenir » corrigé (retour Rémy), page climatisation réversible créée
  (menu, schema, llms.txt), portrait détouré intégré. Build vert, contrôle Playwright
  passé. En attente du contrôle visuel CEO.
- 28/07/2026 (session Builder) : template T3 créé et contenu chauffage Besançon intégralement
  rédigé, sur la branche `design/t3`. Build vert, contrôle visuel Playwright passé. Deux
  défauts trouvés et corrigés en cours de route : opacités Tailwind hors échelle qui rendaient
  le fond de l'en-tête invisible au scroll, et vide asymétrique à droite de l'en-tête des
  pages prestation en l'absence de photo. En attente du contrôle visuel CEO avant de traiter
  le blog et les visuels.
- 28/07/2026 (fin de journée, session CEO) : CONTRÔLE CEO DE LA SESSION BUILDER 4 VALIDÉ.
  Le site est COMPLET côté contenu : home T3, 9 prestations avec photos (dont climatisation
  réversible validée par Rémy), 12 communes avec images uniques, persona Julien Vernier
  définitif (validé Rémy, employee dans le JSON-LD, seul le téléphone reste DEMO), galerie
  réalisations, blog lancé (3 articles publiés + 6 drafts autoblog), 41 pages, build vert.
  Ensemble validé par Rémy sur preview aux trois formats. Journée marquée par deux règles
  permanentes issues de retours Rémy, gravées au CLAUDE.md du site, au CLAUDE.md du
  portefeuille et en mémoire CEO : contrôle visuel trois formats (desktop/mobile 390/iPad
  820) et contrôle anatomique en zoom des images générées (déclencheur : 3 mains sur la
  photo électrique, régénérée et re-contrôlée).
  PROCHAINE SESSION : infra de mise en ligne. Dépend du CEO-portefeuille : 09 Twilio
  (puis remplacement du numéro DEMO via Builder), Resend + lead de test, redirection
  email contact@. Puis sign-off Rémy explicite avant : merge main (déclenchera la 1re
  publication autoblog), domaine + DNS OVH, retrait protection Vercel, canonicalBase,
  levée du noindex EN DERNIER. Rien sans validation explicite de Rémy.
- 29/07/2026 (session CEO, phase infra) : point de situation. Zone DNS toujours en
  enregistrement AFNIC (NS muets), Twilio toujours en file d'attente (cockpit phone null).
  Resend posé par le CEO-portefeuille le 28/07 à 06:09 (production, sensitive) : chaîne
  d'envoi TESTÉE par le CEO site (envoi réel API Resend, expéditeur leads@voltapro.io,
  vers remy@remyzaoui.com, accusé reçu ; confirmation de réception Rémy en attente).
  docs/RUNBOOK-MISE-EN-LIGNE.md créé (préconditions + séquence jour J en 12 étapes,
  piège domaine/protection documenté). Bloquants restants hors périmètre site : zone DNS
  (→ redirection email + re-test formulaire) et numéro 09.
- 29/07/2026 (suite, dotation éditoriale) : règle permanente Rémy enregistrée (CLAUDE.md
  site §3, CLAUDE.md portefeuille, mémoire CEO) : 11 articles publiés au lancement + 78
  brouillons autoblog (6 mois à 3/semaine) constitués AVANT mise en ligne. Exécution par
  l'agent autoblog en conversation, par lots, contrôle CEO entre chaque : lot 2 (007-018,
  nov-jan) VALIDÉ ; lot 3 (8 articles publiés, site à 11) VALIDÉ ; lot 4 (019-033, cœur
  de l'hiver) VALIDÉ ; lot 5 (034-048, grand froid) VALIDÉ ; lot 6 (049-063, sortie
  d'hiver) VALIDÉ ; lot 7 (064-078, printemps) VALIDÉ (voir ci-dessous).
  Méthode de contrôle CEO éprouvée sur chaque lot : scans (tirets, RGE/fluides, prix/%),
  unicité des sujets, liens uniquement vers publiés ou préfixes inférieurs, lecture de
  fond des articles sensibles (sécurité gaz, dégel, technique), build vert, brouillons
  invisibles (11 pages articles rendues), push après validation.
- 29/07/2026 (suite) : **DOTATION ÉDITORIALE COMPLÈTE : 11 articles publiés + 78 brouillons
  autoblog (001-078)**, soit six mois à 3 articles/semaine. Lot 7 contrôlé par le CEO en
  lecture INTÉGRALE des 15 fichiers : article aides publiques (069) exemplaire (aucun
  montant, aucun dispositif nommé, aucune promesse d'éligibilité, renvoi exclusif aux
  organismes officiels), frontières nettes (072 filtres intérieurs vs 055 unité extérieure ;
  bucket remplacement 067-071 = après-décision, renvoie vers « réparer ou remplacer »
  publié sans le doublonner ; 066 maintient l'obligation légale malgré l'hiver sans
  incident), points techniques vérifiés (cuve fioul réglementée, desserte gaz, émetteurs
  PAC, condensats, eau stagnante au retour de vacances), 39 liens internes vérifiés un par
  un (publiés, préfixes strictement inférieurs, 6 slugs services existants), 4 questions
  FAQ partout, dates 14/05-16/06/2027 à 3/semaine, catégories dans la taxonomie existante,
  build vert avec les seuls 11 articles rendus. Un défaut trouvé : coquille « coupler »
  (078 l.35), corrigée par l'agent autoblog (45da719), re-contrôlée (diff limité à la
  ligne), poussée avec le lot (f336696 + 45da719 sur design/t3).
  RESTE AVANT MISE EN LIGNE : DNS OVH (NS toujours muets au 29/07) → redirection contact@
  + re-test formulaire ; numéro 09 Twilio (cockpit phone null) → message Builder pour
  remplacer le DEMO de site.config.ts ; puis sign-off Rémy EXPLICITE et déroulé strict du
  RUNBOOK-MISE-EN-LIGNE.md (noindex levé en DERNIER).
- 29/07/2026 (infra domaine, posée par le CEO-portefeuille, VÉRIFIÉE par le CEO site) :
  domaine LIVRÉ (KYC OVH validé), zone DNS ACTIVE (NS ns10/dns10.ovh.ca répondent,
  vérifié par dig), redirection email ACTIVE (MX mx1/mx2.forwardemail.net + TXT
  forward-email=contact:remy@remyzaoui.com + SPF forwardemail, vérifiés), Search Console
  et Bing vérifiés (TXT google-site-verification présent), Resend en place sur Vercel
  (noms RESEND_API_KEY + RESEND_FROM confirmés en production via vercel env ls ; valeurs
  ILLISIBLES car sensitive, elles ne seront réellement validées que par le lead de test
  du runbook), framework Vercel OK. L'apex pointe encore vers OVH (213.186.33.5) :
  le pointage vers Vercel se fera AU GO-LIVE par le CEO-portefeuille, sur validation Rémy.
  Le 09 Twilio reste en file (surveillance auto du stock, achat auto).
  TESTS CEO du 29/07 : formulaire de bout en bout re-testé en LOCAL (build design/t3,
  clé Resend du coffre leadcatch + expéditeur hello@voltapro.io) → réponse ok ; envoi
  direct API vers contact@ ACCEPTÉ par Resend (accusé id 23040263-bff1-4722-aa81-435451d8fd2b)
  → la chaîne Resend → contact@ → ForwardEmail est engagée. ⏳ ATTENTE : confirmation par
  Rémy de la réception des DEUX emails de test dans sa boîte (preuve finale de la
  redirection). Premier essai de test invalidé par le CEO lui-même : export cassé par
  xargs + nom de variable différent dans le coffre (RESEND_FROM_EMAIL vs RESEND_FROM),
  la route ayant alors envoyé via onboarding@resend.dev sans le signaler (leçon consignée).
  ⚠️ Fragilité relevée dans app/api/contact/route.ts : deliver() n'inspecte PAS la réponse
  Resend (un envoi refusé, ex. RESEND_FROM vide ou invalide en prod, serait avalé en
  silence avec un ok:true renvoyé au visiteur = lead perdu sans trace). Durcissement à
  proposer au Builder avant mise en ligne (vérifier response.ok + console.error du corps
  d'erreur pour les logs Vercel).
- 29/07/2026 (durcissement route contact) : livré par le Builder (ea2ed09, périmètre
  strict deliver() de app/api/contact/route.ts) et CONTRÔLE CEO VALIDÉ : diff relu
  (response.ok inspecté + try/catch réseau, réponse visiteur inchangée, fallback sans
  clé intact, zéro tiret cadratin), build vert (49 pages), et TEST RÉEL du chemin
  d'échec en local avec clé volontairement fausse : le visiteur reçoit ok, le log
  serveur trace [LEAD-FAIL] 401 avec le corps d'erreur Resend ET le lead complet
  (récupérable en cherchant LEAD-FAIL dans les logs Vercel). Chemin nominal validé le
  même jour par l'accusé Resend. La protection anti-leads-perdus est complète.
- 29/07/2026 (réception confirmée + point de vigilance Gmail) : Rémy ne voyait pas les
  emails de test → vérification directe dans Gmail par le CEO : les DEUX emails (lead
  formulaire « Nouveau lead, SOS Chauffage Besançon » et accusé direct) sont bien ARRIVÉS
  le 29/07 à 10:28 UTC. La redirection contact@ → remy@remyzaoui.com est VALIDÉE de bout
  en bout. Mais un filtre Gmail de Rémy classe les emails d'expéditeur voltapro.io hors
  boîte de réception (libellé « 🟠 VoltaPro/CRM & RDV »), d'où l'impression de non-réception.
  ⚠️ RISQUE PROD : si le RESEND_FROM de production est aussi un @voltapro.io, les vrais
  leads seront invisibles dans l'inbox. Au go-live : vérifier où atterrit le lead de test
  et adapter le filtre Gmail (ou l'expéditeur) AVANT de considérer la chaîne comme bonne.
  RAPPEL D'ÉTAT (question Rémy « le site est en ligne ? ») : NON. Site complet mais
  design/t3 non mergée, protection Vercel active, noindex posé, domaine pointé vers OVH.
  Manquent : 09 Twilio (file), sign-off Rémy, déroulé du runbook.

## 🚀 MISE EN LIGNE : 30/07/2026 (sign-off Rémy explicite, runbook déroulé par le CEO)

Décision Rémy : lancement SANS attendre le 09 Twilio (précédent Reims, numéro DEMO
09 39 03 05 13 affiché, remplacement dès attribution). Les 12 étapes, toutes vérifiées :
1. Merge fast-forward design/t3 → main (42 commits), déploiement production READY.
2. Prod contrôlée : title Besançon, zéro trace Metz, noindex encore posé à ce stade.
3. Lead de test depuis la PROD : reçu dans Gmail (expéditeur prod leads@voltapro.io,
   valeurs sensitive validées de fait). ⚠️ rangé hors inbox par le filtre Gmail VoltaPro
   de Rémy → ACTION RÉMY TOUJOURS OUVERTE : ajuster le filtre, sinon leads invisibles.
4. Domaines apex + www ajoutés au projet Vercel.
5. DNS OVH par l'API (horodatage signé sur /auth/time) : A apex 76.76.21.21, www CNAME
   cname.vercel-dns.com, parking supprimé, MX/TXT/SPF email INTACTS. www → apex en 308
   (PATCH project domain). TLS émis, apex 200.
6. canonicalBase → https://sos-chauffage-besancon.fr (Builder, a727316, contrôlé :
   1 fichier, canonicals/OG/JSON-LD/sitemap/llms.txt vérifiés, zéro vercel.app au build).
7. Protection Vercel retirée APRÈS contrôle visuel trois formats sur le domaine réel
   (1440/820/390 : zéro débordement, zéro erreur JS ; artefact fullPage re-vérifié en
   captures viewport, leçon du 28/07).
8. SEO_NOINDEX retiré de la production UNIQUEMENT (preview/dev le gardent) + redeploy :
   meta « index, follow », robots.txt Allow + crawlers IA autorisés + sitemap déclaré.
9. Sitemap soumis : Google Search Console via service account (PUT 204, relecture
   isPending) et Bing SubmitFeed (200). Scripts dans le scratchpad de session.
10. Action autoblog testée en manuel : ÉCHEC au 1er run (fatal pathspec public/conseils
    inexistant, hérité du socle Metz, cf. lessons.md), corrigée par le CEO (7c58957,
    git add conditionnel), re-testée : publication de signes-panne-chauffage-imminente
    en ligne (200), sitemap à 12 articles, 77 brouillons restants (réserve → 25/01/2027).
    ⚠️ À REMONTER AU CEO-PORTEFEUILLE : les autres sites du socle ont le même git add.
11. Cockpit : en-ligne, URL, online=2026-07-30, autoblogEndsAt=2027-01-25, capture
    officielle regénérée via npm run screens.
12. Ce journal. QUESTIONS RÉMY DU JOUR : « pas de photos dans les articles » → exact,
    les articles n'ont pas d'images par conception (frontmatter sans champ image, DA
    typographique T3) ; en faire une éventuelle évolution Builder si Rémy le souhaite.
    « pas visible sur Google » → normal : noindex venait d'être levé, l'indexation
    prend de quelques jours à quelques semaines (sitemap soumis pour l'accélérer).

## MODE EXPLOITATION (depuis le 30/07/2026)
- Suivi : Search Console (couverture, indexation), publications lun/mer/ven, leads.
- EN ATTENTE EXTERNE : 09 Twilio (file) → patch Builder site.config.ts + VoiceUrl +
  test d'appel + cockpit. ACTION RÉMY : filtre Gmail (leads hors inbox).
- Post-J+7 (runbook) : robots/sitemap OK, couverture GSC, test appel 09, autoblog effectif.

## MISE À JOUR N°1 (18/10/2026, kickoff `docs/KICKOFF-MAJ-18-10.md`, branche `maj-1-18-10`)
État au 18/10 (après relecture à froid) : aperçu livré à Rémy, série de contrôles CODE 0 sur le commit c87c63e, en attente de son GO (13 images : photo du bloc 1 + 12 photos de prestation des communes, puis mise en ligne).
- Aperçu : https://sos-chauffage-besancon-c5eh5skd2-remy-2817s-projects.vercel.app (commit c87c63e)
- Note AVANT (grille §8 de la règle de mise à jour) : 0/10 (détail dans tasks/todo.md §0).
- Fait, par chantier : (1) accueil title « Urgence chaudière Besançon, dépannage chauffage 24h/24 » (54 car.), H1 avec « urgence chaudière », description 120-160, 738 mots visibles (check-texte CODE 0) ; (2) `/tarifs` sourcée (`content/tarifs.json`), reliée pied de page + prestations + un paragraphe, jamais au menu, aucun priceRange ; (3) pilier chauffe-eau réécrit avec H2 « Urgence chauffe-eau à Besançon » et schéma dessiné CoupeBallon ; (4) 12 zones avec un fait sourcé geo.api.gouv.fr, titles « métier + commune », carte dessinée du Grand Besançon (`CarteGrandBesancon.tsx`) en bloc 7/8 de l'accueil, page `/zones/besancon` créée ; (5) pages vues sans clic réécrites (gaz, PAC, fioul, clim, contact), titles/descriptions dans les bornes sur 77 routes sauf 3 titles protégés (61/71/64 car., pages page 1 : laissés exprès) ; (6) deux sous-menus de 3 liens + « voir tout », ordinateur et téléphone, contact = formulaire + FAQ + prestations, aucune page orpheline ; (7) bloc 1 scrollytelling « la chaudière qui s'ouvre » (`HeroChaudiere*.tsx`, `EcorcheChaudiere.tsx`) avec formulaire noir à étapes qui avance au clic, PHOTO EN ATTENTE DU GO : dessin provisoire en place dans `public/accueil/*.webp` ; (8) icônes dessinées animées, prestations empilées, formulaire en fin d'accueil, persona « Julien Vernier » retiré partout, FAQ fermée après les zones, bloc 3 déroulé en 6 étapes traits jaune miel (`SequenceIntervention.tsx`) ; (9) pied de page en volets au téléphone (`VoletPied.tsx`), colonnes alignées à 1440, logo centré au pixel ; (10) `scripts/publish-draft` refuse un brouillon hors bornes, cron autoblog 5/semaine, 20 brouillons ajoutés (64 en réserve).
- Visuels de corps : 9 schémas de prestations et 13 cartes de communes DESSINÉS (SVG, `scripts/generate-dessins.py` → `public/dessins/`), 0 $ ; couverture de la page Besançon = carte dessinée (`public/zones/besancon.svg`).
- Contrôles sur l'aperçu (journal `tasks/.controles/sos-chauffage-besancon.fr/`, commit 7d13df4) : footprint OK, design « AUCUN DÉFAUT », blocs-pages « 22 pages, tous les blocs, FAQ et visuels de corps rendus », visuels-articles OK, navigation « complète (12 contrôles) », check-serie « série complète (5 contrôles) », check-texte « OK : texte court ». Vitesse mobile (Lighthouse, 3 passes alternées) : aperçu 95/97/97 médiane 97, production 97/97/97 médiane 97, aucune perte.
- Garde-fous SEO : 9 pages protégées (3 articles en page 1, 4 proches, roche-lez-beaupre, avanne-aveney) avec title identique aperçu/production (curl) ; exception à signaler : première phrase de l'intro de `/zones/roche-lez-beaupre` réordonnée (mots identiques) pour sortir d'une paraphrase détectée par check-footprint.
- Dépenses : DataForSEO 0,09 $ (solde 1,965 $), GO Rémy. Aucune image générée.
- Sous-agents : 3 utilisés (lot d'articles, collecte, relecture à froid) ; lancés sans paramètre `model`, ils ont hérité du modèle de la session (claude-fable-5-1), signalé à Rémy. Plus aucun sous-agent : toutes les corrections faites dans la conversation.
- Relecture à froid (sous-agent 3, note 5/10) et corrections, toutes faites par le CEO : texte du bloc 1 invisible au repos (le panneau collant démarre sous l'en-tête fixe : la progression soustrait désormais la hauteur de l'en-tête, opacité 1 au repos mesurée à 390 et 1440) ; étiquettes de la carte qui se chevauchaient au téléphone (étiquettes décalées par commune, taille par largeur d'écran, filet seulement quand il y en a un) ; paragraphes de plus de 45 mots sur les pages intérieures (126 champs découpés par `\n\n`, mots inchangés, rendu par `lib/text.ts paragraphes()`, JSON-LD FAQ aplati ; 12 phrases uniques de 46-55 mots laissées, zones protégées non découpées) ; logo du pied de page pas centré au pixel au téléphone (`Logo empile`) ; étiquette k1 du schéma du bloc 3 sur les tuyaux (déplacée) ; icônes entretien / électrique / PAC peu lisibles (redessinées : calendrier + flamme, radiateur + éclair, unité extérieure + hélice). Commit 2a33a3b.
- Gabarit provisoire du bloc 1 (commit c87c63e) : la version plate échouait au point 3 HERO du contrôle design sur l'aperçu (écart-type 3,48 derrière le titre, à gauche à 1440) ; redessiné en cuisine (fenêtre, meubles clairs, carrelage, plan de travail, chaudière blanche à deux tuyaux cuivre) → 20,49, « AUCUN DÉFAUT ». Piège : `.next/cache/images` sert l'ancienne image optimisée tant qu'on ne l'efface pas.
- Série finale sur le commit c87c63e (journal `tasks/.controles/`) : blocs-pages, design, navigation, footprint, visuels-articles CODE 0, check-serie « série complète (5 contrôles) passée sur le commit c87c63ea », check-texte « OK : texte court » (738/800, 19/25). Vitesse mobile, 3 passes alternées : production 97/97/97, aperçu 95/95/95 (2 points, limite 3 ; LCP = bande du bloc 1, 2,9 s contre 2,5 s). 9 titles protégés IDEM aperçu/production au curl.
- Points à trancher par Rémy : (a) photos : bloc 1 (modèle 0,15 $) + 12 couvertures de communes aujourd'hui villages/paysages, à remplacer par la prestation finie (~0,05 $ pièce ≈ 0,60 $), total ≈ 0,75 $ sur un solde de 1,965 $ ; (b) JSON-LD : `telephone +33353010025` déjà en production, logique du téléphone intouchable par le kickoff ; (c) FAQ alignée à gauche au téléphone ; (d) 3 titles protégés à 61/71/64 caractères laissés.
- Téléphone : inchangé, `03 53 01 00 25`, `phoneIsDemo: true`.

### Suite du 18/10 : photos et vitesse (GO images de Rémy, « ok go »)
- Aperçu : https://sos-chauffage-besancon-qx62kz7zw-remy-2817s-projects.vercel.app (commit 03179cc), noindex vérifié.
- Photos (commit 2c31a14) : bloc 1 (chaudière murale en cuisine, modèle à 0,15 $) + 12 couvertures de communes = la prestation finie ; dépense réelle fal.ai ≈ 0,54 $ (annoncé 0,75 $). Correction à dire à Rémy : le « solde 1,97 $ » cité était celui de DataForSEO, pas celui des images. serre-les-sapins régénérée, alt de saint-vit corrigé, garde-fou des textes lisibles 13/13 OK. Les zones protégées roche-lez-beaupre et avanne-aveney ont changé de photo et d'alt (title et corps intacts) : signalé à Rémy.
- Réglages : `CHAUDIERE` recalé sur la vraie photo, `ECHELLE_DESSIN` pour l'écorché, bande téléphone 2700×2412, voile ordinateur 0,74 (avertissement 3 HERO à 10,1, sous 12, accepté : verdict « AUCUN DÉFAUT »).
- Vitesse : la vraie photo devient l'élément mesuré par Google (le dessin provisoire était ignoré, trop uniforme). Corrections : la séquence animée s'installe au premier geste, plus à l'hydratation, et la version fixe démarre au même cadre (commit db13fd4, écart visuel au basculement 0,44 % téléphone, 0,07 % ordinateur) ; photo du bloc 1 en qualité 50 et largeur 1600 pour le téléphone (commit 03179cc, 52 → 29 Ko), netteté regardée en densité 3 à 390 px.
- Mesure honnête : l'aperçu Vercel porte une barre d'outils Vercel absente de la production, la comparaison aperçu contre domaine est faussée (87 contre 97). Mesure à armes égales, le code en ligne publié comme aperçu (branche temporaire `mesure-en-ligne`, supprimée) : en ligne 89/90/91 médiane 90, nouveau 88/88/90 médiane 88, perte 2 points (limite #R68 : 3). En local, même écart : 92 contre 91.
- Série finale sur le commit 03179cc (journal `tasks/.controles/`) : blocs-pages, design (« AUCUN DÉFAUT », avertissements 3 HERO et 10 PIED : logo mesuré à la main centré au pixel, 195 = 195), navigation (12 contrôles), footprint, visuels-articles CODE 0 ; check-serie « série complète (5 contrôles) passée sur le commit 03179cc7 » ; check-texte « OK : texte court » (738/800, 19/25). Titles protégés identiques au curl.

### Suite du 18/10 : retour de Rémy sur l'aperçu, corrigé
- Retour de Rémy : pas de formulaire au premier écran du téléphone, « pression, allumage, échangeur » coupé par la loupe, « pièces courantes à bord » touché par le tuyau orange, aucune photo sur les prestations de l'accueil.
- Corrigé (commit 53d2447) : carte « Qu'est-ce qui ne chauffe plus ? » au premier écran du téléphone et de la tablette (un toucher saute au formulaire, étape 2), aussi en « réduire les animations » ; étiquettes du bloc 3 en cartouches sur deux lignes, chaque étape regardée à 390, 485, 820 et 1440 px ; photo sur les 9 prestations.
- Photos (commit a61f24e, GO « Oui va y ») : 5 refaites (gaz, fioul, entretien, ballon, désembouage), ≈ 0,18 $ fal.ai ; total images de la mise à jour ≈ 0,72 $. Mains et personnes zoomées, alts à jour.
- Aperçu : https://sos-chauffage-besancon-4w5w9isje-remy-2817s-projects.vercel.app (a61f24e), noindex vérifié.
- Série sur a61f24e : blocs-pages (22 pages), design « AUCUN DÉFAUT » (points 11 et 12 verts), navigation (12 contrôles), footprint, visuels-articles CODE 0 ; check-serie « série complète (5 contrôles) passée sur le commit a61f24e6 » ; check-texte « OK : texte court » (762/800, 19/25).
- Vitesse mobile à armes égales (code en ligne republié en aperçu, branche `mesure-en-ligne` supprimée) : en ligne 86/93/90 médiane 90, nouveau 88/94/88 médiane 88, perte 2 points (limite 3).

### Mise en ligne du 18/10 (GO Rémy « oui met en ligne strp »)
- main 89e9db4 (merge de `maj-1-18-10`), puis 7d12bb6 : « urgence » dans 6 titles de communes (besancon, ecole-valentin, franois, marchaux-chaudefontaine, miserey-salines, thise ; roche-lez-beaupre et avanne-aveney protégées, inchangées) et requête d'argent « urgence chaudière besançon » déclarée dans CLAUDE.md. Footprint CODE 0, audit-similarite-zones « TOUT EST CARRÉ ».
- Formulaire : UN envoi test (nom TEST, filtré par Rank OS : ni fiche ni SMS), reçu dans Gmail à 13:26:53 UTC ; effacement Gmail refusé faute de droit, demandé à Rémy. check-resend CODE 0.
- `check-fin-de-site.py sos-chauffage-besancon.fr` : CODE 0, « OK : contrôle SEO et GEO complet, aucun défaut ».
- Indexation (gsc-indexation-pages : 44/74) : posées dans Rank OS l'accueil refait, /tarifs, /zones/besancon (depuis 18/10), /zones/miserey-salines et /zones/serre-les-sapins (en double) ; les 25 articles non indexés sont ignorés par Rank OS (règle du fichier).
- Rank OS (cockpit 0c93e392) : travaux 18/10 note 0 → 9 (point 9 à moitié : vitesse 88 sous les 91 visés), autoblog 5/semaine relevé le 18/10, fin 14/01/2027, capture refaite et regardée.

### Vitesse sur téléphone (18/10, « oui vas y » de Rémy)
- Photos servies en AVIF d'abord, WebP en repli (`next.config.js`, main 3980e70) : photo du bloc 1 de 16 Ko à 9 Ko en 1080 px, netteté identique zoomée.
- Écarté : `content-visibility` sur le bas de l'accueil (zéro point gagné, sections blanches dans les captures pleine page).
- Aperçu contre aperçu de l'ancienne version, en alternance : 88 contre 88. Série check-serie CODE 0 sur 3980e70 (design, navigation, blocs, footprint, visuels).
- Domaine après mise en ligne : 97, 92, 90, médiane 92 (91 avant). Point 9 atteint : Rank OS travaux 0 → 10 (cockpit ed2eb46b).
