# Intent: refonte du site corporate ChainDataX

- **Initiateur / Product owner :** Vincent Juge
- **Date :** 2026-12-08 (mis à jour le 2026-12-08 après revue PO)
- **Statut :** ACCEPTÉ par le PO le 2026-12-08 — à committer (étape 1 : Plan terminée → étape 2 : `spec.md`)

## Problème

Le site actuel (chaindatax.com, en ligne depuis 2023) ne reflète plus l'offre :

- **Le positionnement est daté.** Le titre de la page, la meta description et une des trois sections mettent la
  blockchain au premier plan. Ce n'est plus une offre.
- **Les compétences actuelles ne sont pas présentées.** L'IA est réduite à un bloc « ML / Deep learning / NLP »
  générique, sans IA générative, agents ni intégration de LLM. Le product design et le build, l'engineering management
  et l'architecture sont absents ou seulement évoqués dans « CTO as a Service ».
- **Le contenu manque de crédibilité et d'incarnation.** Les textes sont génériques, écrits en « nous » corporate et
  inspirés d'un site concurrent. Il y a des doublons (« Technology evangelism » reprend « technical due diligence »),
  le footer affiche © 2023 et il n'y a pas d'og:image. Le site ne dit pas qui est derrière ChainDataX.
- **Le design est daté et fragile.** Grille 2 colonnes non responsive, polices chargées mais inutilisées (Inter,
  Montserrat), vidéo hero lourde. Un nouveau logo est en cours (`assets/logo.svg` modifié,
  `assets/logo-white.svg` ajouté, non committés).
- **La stack est vieillissante.** Next.js 13.2, React 18.2 et les dépendances datent de 2023.

## Résultat attendu

Un site **one-page, bilingue FR/EN, à la première personne**. Un visiteur (dirigeant, CEO de startup ou de PME,
investisseur, DSI) comprend en moins de 10 secondes :

1. **Qui je suis :** Vincent Juge, partenaire technologique senior et AI-native, qui aide à concevoir, construire
   et piloter des produits logiciels. ChainDataX est la structure.
2. **Ce que je fais.** Les 4 piliers ont été validés :
   - **IA appliquée :** stratégie IA, intégration de LLM, agents, RAG, automatisation, IA dans le SDLC
     (AI-native engineering).
   - **Product design & build :** de l'idée au MVP puis au produit (discovery, UX, prototypage, développement).
   - **Architecture :** architecture de solution, cloud, data, revue d'architecture, ADR.
   - **Engineering management / CTO as a Service :** CTO à temps partagé, structuration d'équipe, process,
     recrutement, due diligence technique.
3. **Pourquoi moi :** l'expérience et la manière de travailler, présentées sobrement. Pas de références clients ni de
   cas chiffrés (choix de discrétion). Pour le parcours détaillé, un lien renvoie vers mon profil LinkedIn.
4. **Comment me contacter :** un CTA clair, présent sur chaque section.

La blockchain est **supprimée entièrement** :

- le titre, les méta-données et la section ;
- les composants `Blockchain` et `Expertise` (pour la mention « blockchain & crypto ») ;
- l'asset `public/blockchain_header.png` ;
- toute mention dans le footer.

Le site doit rester simple à maintenir par une seule personne. La **refonte visuelle** (inspiration itrexgroup.com) fait
l'objet d'un intent séparé : [`2026-12-corp-site-design`](../2026-12-corp-site-design/intent.md). Ce chantier-ci ne
fait que les corrections de mise en page nécessaires (responsive, nouvelles sections, sélecteur de langue).

## Décisions PO (2026-12-08)

| Sujet | Décision |
|---|---|
| Langue | Bilingue FR/EN |
| Structure | One-page avec ancres, une version par langue |
| Blockchain | Suppression totale, sans mention d'historique |
| Offres | Les 4 piliers ci-dessus |
| Persona / ton | Première personne (« je »), pas de « nous » |
| Preuves | Aucune référence client ni chiffre : discrétion, renvoi vers LinkedIn |
| Socle technique | Mise à jour de Next.js (et des dépendances) dans le même chantier |
| Design | Refonte visuelle dans un intent/spec séparé, inspiration itrexgroup.com |
| À propos | Lien vers le profil LinkedIn https://www.linkedin.com/in/vincentjuge/ |
| Délai | Mise en ligne ASAP : on priorise le contenu, la suppression de la blockchain et la mise à jour de la stack |

## Utilisateurs et systèmes concernés

- **Visiteurs :** prospects, partenaires, recruteurs, investisseurs, francophones et anglophones.
- **Product owner / mainteneur :** Vincent.
- **Systèmes :**
  - Next.js 13.2 en Pages Router, à mettre à jour : `pages/index.tsx` et les composants `Hero`, `Section`, `Cto`,
    `Blockchain`, `Machinelearning`, `Footer`, `Navbar`, `Expertise`.
  - Formulaire de contact : `ContactModal` → `pages/api/contact.ts` → SendGrid.
  - Médias sur S3 + CloudFront (vidéo hero).
  - `public/sitemap.xml` et `robots.txt` maintenus à la main. Ils devront lister les deux langues.
  - Assets de marque : `assets/logo*.svg`, `public/favicon.ico`, polices Neue Haas Display.

## Contraintes

- **Un seul mainteneur :** pas de CMS. Le contenu FR et EN vit dans le repo, séparé des composants (fichiers de
  contenu ou dictionnaires par langue), pour qu'on puisse modifier un texte sans toucher au code.
- **Bilingue et SEO :**
  - une URL par langue, par exemple `/fr` et `/en` ;
  - des balises `hreflang` et une langue `<html lang>` correcte ;
  - des méta-données et une og:image par langue ;
  - une redirection ou une détection de langue par défaut à définir dans la spec.
- **Contact :** le formulaire doit continuer de fonctionner (SendGrid, `SENDGRID_API_KEY`). Ses libellés sont
  traduits.
- **SEO existant :** même domaine, sitemap à jour.
- **Mise à jour de Next.js :** le passage Pages Router → App Router est à trancher dans la spec ou le plan
  (impact sur l'i18n et la route API). Le lint et le build doivent passer après la mise à jour.
- **Vérification :** il n'y a pas de suite de tests. Le minimum est `npm run lint` + `npm run build` + des captures
  d'écran desktop et mobile, pour chaque langue.
- **Mentions légales :** SIRET, TVA et ville sont conservés.
- **Sécurité :** `pages/api/contact.ts` injecte le body dans le HTML de l'email sans échappement. Cette route n'est
  en fait plus appelée : `ContactModal` ouvre un lien `mailto:`. Son sort est tranché dans la spec.

## Hors périmètre

- Blog et articles (Medium reste le canal).
- Références clients, cas d'usage, témoignages.
- Espace client, authentification.
- Changement d'hébergeur.
- Refonte visuelle (palette, typographie, composants) : voir l'intent design.

## Questions ouvertes

Aucune. Elles ont toutes été tranchées le 2026-12-08 (voir « Décisions PO »).

## Critères de succès

- Zéro occurrence de « blockchain » dans le code, le contenu, les méta-données et les assets
  (`grep -ri blockchain` ne renvoie rien hors `docs/`).
- Les 4 piliers ont chacun leur section, avec une proposition de valeur, des livrables concrets et un CTA, en FR et
  en EN.
- Tout le contenu est rédigé à la première personne.
- Les URL FR et EN sont servies, avec `hreflang`, et un sélecteur de langue est visible.
- Next.js et les dépendances sont à jour, `npm run lint` et `npm run build` passent.
- Lighthouse ≥ 90 en Performance, Accessibilité, Best Practices et SEO, sur mobile.
- Rendu correct de 375 px à 1440 px.
- Contact testé de bout en bout après la mise en ligne, en FR et en EN.
- `sitemap.xml` à jour avec les deux langues, og:image présente.
