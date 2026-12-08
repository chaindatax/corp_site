# Spec: refonte contenu, bilingue FR/EN, mise à jour de la stack

- **Source :** [`intent.md`](intent.md) (accepté le 2026-12-08)
- **Rédigé par :** Claude, relu par le PO (Vincent)
- **Statut :** ACCEPTÉ par le PO le 2026-12-08 (étape 2 : Design terminée → étape 3 : `plan.md`).
- **Priorité :** mise en ligne ASAP. On livre le contenu et la stack ; la refonte visuelle est dans
  [`2026-12-corp-site-design`](../2026-12-corp-site-design/intent.md).

> **Décisions PO du 2026-12-08 :**
> - D1 : SendGrid et la route `/api/contact` sont supprimés ; le contact passe par `mailto:` ;
> - D2 : la langue est détectée depuis le navigateur, avec le français par défaut ;
> - D3 : passage à l'App Router.
>
> **Reste à fournir avant le merge, sans bloquer le plan :** le contenu « À propos » (`[À COMPLÉTER]`) et
> l'hébergeur, qui détermine où se fait la redirection de `/`.

---

## 1. Constat technique (état actuel)

| Élément                                                           | État                                                                                                  | Conséquence                                                                            |
|-------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------|
| Next.js 13.2.4, React 18.2, TS 5.0                                | Versions de 2023. Next 16.5 et React 19.3 sont disponibles.                                           | Mise à jour majeure (13 → 16)                                                          |
| Pages Router (`pages/`)                                           | Une page et une route API                                                                             | La migration vers l'App Router est peu coûteuse                                        |
| `ContactModal`                                                    | Le formulaire n'appelle plus `/api/contact` : `onSubmit` est commenté et le bouton ouvre un `mailto:` | `pages/api/contact.ts` et SendGrid sont du code mort, avec une faille d'injection HTML |
| `Blockchain.tsx`, `Expertise.tsx`, `public/blockchain_header.png` | Contenu blockchain                                                                                    | À supprimer                                                                            |
| `Inter` (`pages/index.tsx`), Montserrat (`_document.tsx`)         | Chargées, jamais utilisées                                                                            | À supprimer                                                                            |
| `sass`, `react-sticky`, `react-stickynode`, `http-status`         | Aucun import trouvé (à confirmer dans le plan)                                                        | À supprimer                                                                            |
| `Section` : `grid-cols-2`                                         | Non responsive                                                                                        | Passer à `grid-cols-1 md:grid-cols-2`                                                  |
| `sitemap.xml`, `robots.txt`                                       | Écrits à la main ; lastmod en 2023                                                                    | Générés par Next (`app/sitemap.ts`, `app/robots.ts`)                                   |
| `CLAUDE.md`                                                       | Indique que le contact passe par SendGrid, ce qui est faux                                            | À mettre à jour en fin de build                                                        |

## 2. Décisions techniques

### 2.1 Stack cible

- `next@16` (dernière 16.x), `react@19`, `react-dom@19`, `eslint-config-next@16`, `@types/react@19`.
- **TypeScript :** dernière 5.x supportée par Next 16. TS 7.0 (compilateur natif) est exclu tant que Next ne le
  supporte pas officiellement.
- **Tailwind :** on reste en 3.4 (dernière 3.x). Le passage à v4 relève du chantier design.
- `framer-motion` et `react-icons` passent à leur dernière version majeure.
- **ESLint :** `next lint` est retiré dans les versions récentes de Next. On passe à `eslint` en config flat, et le
  script `npm run lint` est conservé. À vérifier dans le plan.

### 2.2 D3 : App Router (validé)

On passe à l'App Router, pour ces raisons :

- le site est minuscule (une page), donc la migration coûte peu ;
- l'i18n par segment `[lang]` est le modèle officiel en App Router (l'i18n intégrée du Pages Router n'est pas
  supportée par l'App Router) ;
- l'API Metadata gère nativement `hreflang` (`alternates.languages`), l'og:image, le sitemap et robots.

Arborescence cible :

```
app/
  [lang]/
    layout.tsx        # <html lang={lang}>, police Neue Haas, Navbar, metadata par langue
    page.tsx          # one-page : Hero, 4 piliers, À propos, Footer
    opengraph-image.tsx  # og:image générée (next/og), titre localisé
  sitemap.ts          # /fr et /en avec alternates
  robots.ts
proxy.ts (ou middleware.ts selon la version)  # "/" → /fr ou /en
content/
  types.ts            # type Content partagé
  fr.ts
  en.ts
components/           # Hero, Section, Navbar, Footer, ContactModal, CTAButton, LanguageSwitcher, About
```

`pages/`, `public/sitemap.xml` et `public/robots.txt` sont supprimés.

### 2.3 i18n

- Deux locales : `fr` et `en`. Les routes `/fr` et `/en` sont générées statiquement (`generateStaticParams`).
- **D2, langue par défaut (validé) :** la requête sur `/` redirige selon `Accept-Language` (langue du navigateur).
  Si l'en-tête est absent ou ne contient ni `fr` ni `en`, on redirige vers `fr`.
- **Contenu :** `content/fr.ts` et `content/en.ts` exportent un objet typé `Content`. TypeScript garantit la parité
  des clés entre les deux langues : une clé manquante casse le build. Le contenu ne contient aucun JSX, seulement des
  chaînes et des tableaux.
- **Sélecteur de langue :** des liens `FR | EN` dans la `Navbar` (desktop et mobile), qui conservent l'ancre courante.
- **Ancres :** identiques dans les deux langues (`#ai`, `#product`, `#architecture`, `#cto`, `#about`).
- **Metadata par langue :**
  - `title` et `description` ;
  - `openGraph` (avec `locale` en `fr_FR` ou `en_US`) ;
  - `alternates.canonical` ;
  - `alternates.languages` : `fr`, `en` et `x-default` → `/`.

### 2.4 D1 : contact (validé)

On **garde le `mailto:` (comportement actuel en production) et de supprimer la route
`/api/contact`, la dépendance `@sendgrid/mail` et la variable `SENDGRID_API_KEY`**, parce que :

- c'est ce qui fonctionne aujourd'hui ;
- ça supprime la faille d'injection et une dépendance ;
- il n'y a pas de clé à gérer à l'hébergement.

`ContactModal` est nettoyé : on retire les champs commentés et les états inutilisés, et on traduit les libellés.

L'alternative d'un vrai formulaire (Server Action + SendGrid) a été écartée.

### 2.5 Mise en page (minimum, sans refonte)

- `Section` : grille responsive, `bgImage` optionnel (fond sombre uni sinon), texte non justifié (le `text-justify`
  dégrade la lisibilité sur mobile).
- Les nouvelles sections Product et Architecture n'ont pas d'image d'en-tête : elles utilisent le fond uni.
  `cto_header.png` est conservé pour CTO et `ml_header.png` pour l'IA.
- Nouveau composant `About` : texte, liste de points forts, lien LinkedIn.
- Footer : © avec l'année courante calculée, mentions légales conservées.
- Le hero vidéo est conservé tel quel (le chantier design tranchera).

## 3. Structure de la page (dans l'ordre)

Les piliers sont classés par niveau de valeur, du plus stratégique au plus opérationnel (décision PO du 2026-12-08).


1. **Navbar** : logo et ancres (CTO · IA · Architecture · Produit · À propos), contact, `FR | EN`.
2. **Hero** : titre, sous-titre, CTA « Me contacter ».
3. **CTO as a Service & engineering management** (`#cto`)
4. **IA appliquée** (`#ai`)
5. **Architecture** (`#architecture`)
6. **Product design & build** (`#product`)
7. **À propos** (`#about`)
8. **Footer**

Chaque section de pilier contient un titre, un sous-titre, une intro, un CTA et 4 à 6 livrables (titre + 1 phrase).

## 4. Contenu (FR / EN)

Tout le contenu est à la première personne. Ces textes sont des propositions à relire : ils seront recopiés tels quels
dans `content/*.ts`.

### 4.1 Meta

| | FR | EN |
|---|---|---|
| title | ChainDataX — Vincent Jugé, CTO as a Service, IA & architecture logicielle | ChainDataX — Vincent Jugé, Fractional CTO, AI & Software Architecture |
| description | J'accompagne startups et PME pour concevoir, construire et piloter leurs produits logiciels : IA appliquée, product design, architecture et CTO à temps partagé. | I help startups and SMEs design, build and run their software products: applied AI, product design, architecture and fractional CTO services. |

### 4.2 Hero

| | FR | EN |
|---|---|---|
| titre | Votre partenaire technologique | Your technology partner |
| sous-titre | Je conçois, construis et pilote des produits logiciels — avec l'IA au cœur. | I design, build and lead software products — with AI at the core. |
| CTA | Me contacter | Get in touch |

### 4.3 IA appliquée (`#ai`) — image `ml_header.png`

- **Titre :** FR « IA appliquée » / EN « Applied AI »
- **Sous-titre :** FR « de l'idée à la production » / EN « from idea to production »
- **Intro :**
  - FR : « J'aide les équipes à passer de l'expérimentation à des usages d'IA qui créent de la valeur : intégration
    de LLM, agents, automatisation, et transformation de la façon dont on conçoit le logiciel. »
  - EN : « I help teams move from experimentation to AI that delivers value: LLM integration, agents, automation, and
    a new way of building software. »
- **CTA :** FR « Parlons de votre projet IA » / EN « Let's talk about your AI project »

| Livrable FR | Livrable EN |
|---|---|
| **Stratégie IA** — Identifier les cas d'usage à fort impact, évaluer faisabilité et risques, construire une feuille de route réaliste. | **AI strategy** — Identify high-impact use cases, assess feasibility and risk, and build a realistic roadmap. |
| **Intégration de LLM** — Brancher les modèles de langage sur vos produits et vos données, de façon fiable, sécurisée et maîtrisée en coûts. | **LLM integration** — Connect language models to your products and data — reliably, securely and cost-effectively. |
| **Agents & automatisation** — Concevoir des agents qui exécutent de vrais processus métier, avec les bons garde-fous et une supervision humaine. | **Agents & automation** — Design agents that run real business processes, with the right guardrails and human oversight. |
| **RAG & données** — Exploiter vos documents et votre connaissance interne grâce à la recherche augmentée et à des pipelines de données solides. | **RAG & data** — Put your documents and internal knowledge to work with retrieval-augmented generation and solid data pipelines. |
| **AI-native engineering** — Faire entrer l'IA dans le cycle de développement : spécifications, code, revue, tests — pour livrer plus vite sans perdre en qualité. | **AI-native engineering** — Bring AI into the development lifecycle — specs, code, review, testing — to ship faster without losing quality. |

### 4.4 Product design & build (`#product`) — pas d'image

- **Titre :** FR « Product design & build » / EN « Product design & build »
- **Sous-titre :** FR « de l'idée au produit » / EN « from idea to product »
- **Intro :**
  - FR : « Je transforme une idée en produit utilisé : comprendre le besoin, prototyper vite, construire un MVP
    solide, puis le faire grandir. »
  - EN : « I turn ideas into products people use: understand the need, prototype fast, build a solid MVP, then
    grow it. »
- **CTA :** FR « Construisons votre produit » / EN « Let's build your product »

| Livrable FR | Livrable EN |
|---|---|
| **Discovery** — Clarifier le problème, les utilisateurs et la proposition de valeur avant d'écrire la première ligne de code. | **Discovery** — Clarify the problem, users and value proposition before writing the first line of code. |
| **Prototypage** — Des maquettes et prototypes interactifs pour tester les idées rapidement auprès des vrais utilisateurs. | **Prototyping** — Mock-ups and interactive prototypes to test ideas quickly with real users. |
| **MVP** — Livrer une première version utile en quelques semaines, sur des fondations qui tiendront la suite. | **MVP** — Ship a useful first version in weeks, on foundations that will hold. |
| **Développement produit** — Faire évoluer le produit par itérations courtes, pilotées par les retours et les métriques. | **Product development** — Evolve the product in short iterations, driven by feedback and metrics. |

### 4.5 Architecture (`#architecture`) — pas d'image

- **Titre :** FR « Architecture » / EN « Architecture »
- **Sous-titre :** FR « des systèmes qui tiennent dans la durée » / EN « systems built to last »
- **Intro :**
  - FR : « Je conçois des architectures simples, évolutives et maîtrisées en coûts, et je documente les décisions
    pour que l'équipe puisse s'en emparer. »
  - EN : « I design architectures that are simple, scalable and cost-aware, and I document decisions so the team
    can own them. »
- **CTA :** FR « Faire relire mon architecture » / EN « Get my architecture reviewed »

| Livrable FR | Livrable EN |
|---|---|
| **Architecture de solution** — Concevoir la cible technique : découpage, intégrations, données, sécurité. | **Solution architecture** — Design the target system: boundaries, integrations, data, security. |
| **Cloud & data** — Choisir et structurer les briques cloud et data adaptées à votre taille et à vos contraintes. | **Cloud & data** — Choose and structure the cloud and data building blocks that fit your size and constraints. |
| **Revue d'architecture** — Auditer l'existant, identifier les risques et la dette, proposer un plan d'amélioration priorisé. | **Architecture review** — Audit what exists, surface risks and technical debt, and propose a prioritised improvement plan. |
| **Décisions documentées** — Formaliser les choix structurants (ADR, cartographies) pour aligner l'équipe et les parties prenantes. | **Documented decisions** — Record key choices (ADRs, system maps) to align the team and stakeholders. |

### 4.6 CTO as a Service & engineering management (`#cto`) — image `cto_header.png`

- **Titre :** FR « CTO as a Service » / EN « Fractional CTO »
- **Sous-titre :** FR « & engineering management » / EN « & engineering management »
- **Intro :**
  - FR : « Je prends le rôle de CTO à temps partagé : aligner la technique sur les objectifs business, structurer
    l'équipe et les process, et sécuriser les décisions clés. »
  - EN : « I step in as your part-time CTO: align technology with business goals, structure the team and processes,
    and de-risk key decisions. »
- **CTA :** FR « Réserver un CTO » / EN « Book a fractional CTO »

| Livrable FR | Livrable EN |
|---|---|
| **Stratégie & roadmap technique** — Traduire la vision business en feuille de route technique et en arbitrages clairs. | **Tech strategy & roadmap** — Turn the business vision into a technical roadmap and clear trade-offs. |
| **Engineering management** — Structurer l'équipe, les rôles et les rituels ; accompagner les leads ; installer une culture de livraison. | **Engineering management** — Structure the team, roles and rituals; coach leads; build a delivery culture. |
| **Recrutement** — Définir les profils, mener les entretiens techniques, construire l'équipe dont vous avez besoin. | **Hiring** — Define profiles, run technical interviews, and build the team you need. |
| **Process & delivery** — Mettre en place des pratiques de développement, de qualité et de déploiement adaptées à votre stade. | **Process & delivery** — Set up development, quality and deployment practices that fit your stage. |
| **Due diligence technique** — Évaluer produit, architecture, équipe et process pour une levée de fonds ou une acquisition. | **Technical due diligence** — Assess product, architecture, team and processes for a fundraise or acquisition. |

### 4.7 À propos (`#about`)

- **Titre :** FR « À propos » / EN « About me »
- **Texte :**
  - FR : « Je suis Vincent Jugé, fondateur de ChainDataX. `[À COMPLÉTER : 2–3 phrases sur ton parcours — années
    d'expérience, types de rôles (CTO, architecte, lead…), secteurs — sans citer de clients.]` »
  - EN : « I'm Vincent Jugé, founder of ChainDataX. `[TO COMPLETE: same, in English.]` »
- **Points forts** (3 puces) : `[À COMPLÉTER]`, par exemple « Basé à Rouen, missions en France et à distance ».
- **Lien :** FR « Mon parcours sur LinkedIn » / EN « My background on LinkedIn »
  → https://www.linkedin.com/in/vincentjuge/

> Je n'invente aucun élément de parcours. Le build ne peut pas être mergé tant qu'il reste un `[À COMPLÉTER]`.

### 4.8 Contact (modale)

| | FR | EN |
|---|---|---|
| titre | Me contacter | Get in touch |
| champ nom | Votre nom | Your name |
| champ message | Votre message | Your message |
| message par défaut | Bonjour, j'aimerais échanger avec vous. | Hi, I would like to get in touch. |
| objet par défaut | Demande de contact | Contact request |
| bouton | Envoyer par email | Send by email |

### 4.9 Footer

| | FR | EN |
|---|---|---|
| tagline | J'aide les entreprises à concevoir, construire et piloter leurs produits logiciels, avec l'IA au cœur. | I help companies design, build and run their software products, with AI at the core. |
| mentions | SIRET 919 485 052 000 14 · TVA FR14919485052 · Rouen, France · contact@chaindatax.com · © {année} ChainDataX | Company ID 919 485 052 000 14 · VAT FR14919485052 · Rouen, France · contact@chaindatax.com · © {year} ChainDataX |

Liens du footer : LinkedIn (page entreprise), Medium, GitHub. Le LinkedIn personnel est dans la section « À propos ».

## 5. Suppressions

- `components/Blockchain.tsx`, `components/Expertise.tsx`, `components/Machinelearning.tsx` et `components/Cto.tsx`
  (remplacés par du contenu piloté par `content/*.ts`).
- `public/blockchain_header.png`.
- `pages/` en entier : `_app`, `_document`, `index` et `api/contact`.
- `public/sitemap.xml` et `public/robots.txt`, remplacés par leurs équivalents générés.
- Les dépendances inutilisées (§1).
- Le Montserrat et l'Inter.

## 6. Critères d'acceptation (vérifiables)

1. `grep -ri blockchain --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=docs .` ne renvoie rien.
2. `npm run lint` et `npm run build` passent sans erreur.
3. `GET /` renvoie une redirection vers `/fr` ou `/en` selon `Accept-Language`.
4. `/fr` et `/en` renvoient 200, avec `<html lang>` correct, `hreflang` (`fr`, `en`, `x-default`), une `canonical` et
   une og:image.
5. `/sitemap.xml` liste `/fr` et `/en` ; `/robots.txt` référence le sitemap.
6. Le sélecteur de langue bascule entre `/fr#x` et `/en#x`.
7. Toutes les chaînes visibles viennent de `content/*.ts`, et les deux fichiers ont les mêmes clés (garanti par le
   type).
8. Aucun `[À COMPLÉTER]` restant dans `content/`.
9. Captures à 375 px et 1440 px, en FR et en EN, jointes à la PR. Aucun débordement horizontal.
10. Le contact ouvre un `mailto:` correctement encodé (objet et corps), dans les deux langues.
11. `CLAUDE.md` est mis à jour pour décrire la nouvelle architecture (App Router, `content/`, i18n, contact).
12. Lighthouse mobile : on mesure et on joint le résultat. ≥ 90 est visé, mais il n'est pas bloquant ici à cause
    de la vidéo hero, qui relève du chantier design.

## 7. Risques

| Risque | Mitigation |
|---|---|
| Saut de version 13 → 16 (APIs `next/image`, `next/link`, fonts, ESLint) | Migration vers l'App Router en réécrivant ces fichiers, `npm run build` à chaque étape |
| `framer-motion` en composant serveur | Les composants animés sont marqués `"use client"` |
| Hébergement inconnu dans le repo (Vercel ?), redirection via proxy/middleware | À confirmer dans le plan. Si l'hébergement est statique, la redirection `/` passe côté client |
| Le SEO de l'ancienne URL `/` | La redirection 307 vers la langue préserve l'accès ; le sitemap est soumis de nouveau |
