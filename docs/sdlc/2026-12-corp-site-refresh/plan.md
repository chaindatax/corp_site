# Plan: refonte contenu, bilingue FR/EN, Next 16 + App Router

> Une fois approuvé, ce plan sera committé tel quel dans `docs/sdlc/2026-12-corp-site-refresh/plan.md`.
> Sources : [`intent.md`](intent.md) et [`spec.md`](spec.md), acceptés le 2026-12-08. Hébergement : **Vercel**.

## Contexte

Le site met encore la blockchain en avant, ne présente pas les offres actuelles et tourne sur Next 13.2 (2023). La spec
acceptée prévoit :

- une one-page bilingue (`/fr`, `/en`) à la première personne, avec 4 piliers : IA appliquée, Product design & build,
  Architecture, CTO as a Service & engineering management ;
- la suppression totale de la blockchain et de SendGrid (le contact passe par `mailto:`) ;
- le passage à Next 16 et à l'App Router ;
- `/` redirigé selon la langue du navigateur, avec le français par défaut.

La refonte visuelle est hors périmètre : elle fait l'objet d'un chantier séparé.

## Fichiers qui changent

**Créés**

- `app/[lang]/layout.tsx` : `<html lang>`, police Neue Haas, `Navbar`, `generateMetadata`, `generateStaticParams`,
  `dynamicParams = false`.
- `app/[lang]/page.tsx` : Hero, 4 `Section`, `About`, `Footer`.
- `app/[lang]/opengraph-image.tsx` : og:image générée avec `next/og`, titre localisé, fond noir.
- `app/sitemap.ts`, `app/robots.ts`.
- `proxy.ts` : redirection de `/` vers la langue.
- `lib/i18n.ts` : `locales = ['fr','en'] as const`, type `Locale`, `defaultLocale = 'fr'`, `isLocale()`,
  `negotiateLocale(acceptLanguage)`, `getContent(lang)`, `SITE_URL = 'https://www.chaindatax.com'`.
- `content/types.ts` (type `Content`), `content/fr.ts`, `content/en.ts` : textes repris mot pour mot de spec §4.
- `components/About.tsx`, `components/LanguageSwitcher.tsx`.
- `eslint.config.mjs` : config flat avec `eslint-config-next/core-web-vitals`.

**Modifiés**

- `components/Section.tsx` :
  - `"use client"` (framer-motion) ;
  - `bgImage` optionnel, avec un fond `bg-black` à la place ;
  - grille `grid-cols-1 md:grid-cols-2` ;
  - on retire `text-justify` ;
  - on reçoit `contact` (les libellés) pour le CTA.
- `components/Hero.tsx`, `CTAButton.tsx` : `"use client"`, textes passés en props.
- `components/ContactModal.tsx` :
  - libellés en props ;
  - `mailto:` construit avec `encodeURIComponent` ;
  - on supprime `fetch("api/contact")`, `result`, `email`/`subject` et les champs commentés.
- `components/Navbar.tsx` :
  - liens d'ancres issus du contenu, plus `LanguageSwitcher` ;
  - « contact » devient un `<button>` au lieu de `<Link href="/">` ;
  - nettoyage du listener `scroll` dans le `useEffect` ;
  - le `console.log` de bienvenue, déplacé depuis `_app.tsx`.
- `components/Footer.tsx` : textes en props, `© {new Date().getFullYear()}`.
- `package.json`, `tsconfig.json` (ajusté par `next build` : `moduleResolution: bundler`, plugin `next`).
- `CLAUDE.md`, `README.md` : nouvelle architecture, i18n, contact via `mailto:`, plus de SendGrid.

**Supprimés**

- `pages/` (`_app`, `_document`, `index`, `api/contact`).
- `components/Blockchain.tsx`, `Expertise.tsx`, `Cto.tsx`, `Machinelearning.tsx`.
- `public/blockchain_header.png`, `public/sitemap.xml`, `public/robots.txt`.
- `.eslintrc.json`.

**Non touchés :** `assets/logo.svg` et `assets/logo-white.svg` (tes modifications en cours, non committées),
`styles/globals.css` (seul l'import change de place), `tailwind.config.js`, `postcss.config.js`, et
`public/cto_header.png` / `ml_header.png` (réutilisés).

## Ordre de travail

Tout se fait sur la branche `feat/corp-site-refresh`, avec un commit par étape. Pas de push sans ton accord.

1. **Artefacts SDLC.** Commit de `docs/sdlc/**` (`intent.md`, `spec.md`, `plan.md`, `README.md`, l'intent design).
2. **Dépendances.**
   - Installer : `next@16`, `react@19`, `react-dom@19`, `eslint-config-next@16`, `eslint@9`, `framer-motion@latest`,
     `react-icons@5`.
   - En devDependencies : `typescript@5`, `@types/react@19`, `@types/react-dom@19`, `@types/node@22`,
     `tailwindcss@3.4`, `postcss`, `autoprefixer`.
   - Désinstaller : `@sendgrid/mail`, `http-status`, `react-sticky`, `react-stickynode`, `@types/react-stickynode`,
     `sass`.
   - Remplacer le script `lint` par `eslint .`, ajouter `eslint.config.mjs` et supprimer `.eslintrc.json`.
3. **Socle i18n.**
   - `lib/i18n.ts` et `content/*` : la parité FR/EN est garantie par `satisfies Content`.
   - `negotiateLocale` parse `Accept-Language` avec les q-values, sans dépendance. Il renvoie la première langue
     `fr*`/`en*`, sinon `fr`.
4. **App Router.**
   - `app/[lang]/layout.tsx` et `page.tsx`. Avec Next 15+, `params` est une `Promise` : il faut `await params`.
   - On déplace la config `localFont` de `pages/_app.tsx`, en ajustant les chemins (`../../public/fonts/...`).
   - `generateMetadata` : `title`, `description`, `metadataBase`, `alternates` (`canonical` ; `languages` avec `fr`,
     `en` et `x-default: '/'`), `openGraph` (avec `locale`).
5. **Composants.** On adapte `Section`, `Hero`, `CTAButton`, `ContactModal`, `Navbar` et `Footer`, puis on ajoute
   `About` et `LanguageSwitcher`. Le sélecteur garde l'ancre courante via `window.location.hash`.
6. **`proxy.ts`.**
   - Le matcher exclut `_next`, `api`, `sitemap.xml`, `robots.txt`, `favicon.ico` et les fichiers avec extension.
   - Un chemin sans préfixe de langue reçoit une redirection 307 vers `/{negotiateLocale}{path}`, avec l'en-tête
     `Vary: Accept-Language`.
   - Next 16 a renommé `middleware.ts` en `proxy.ts`. Si la version installée diffère, on suit le message du build.
7. **SEO.** `sitemap.ts` (`/fr` et `/en` avec `alternates.languages`), `robots.ts` (référence au sitemap),
   `opengraph-image.tsx`.
8. **Suppressions** (liste ci-dessus), puis `grep -ri blockchain`.
9. **Docs.** Mise à jour de `CLAUDE.md` et `README.md`.
10. **Vérification** (section suivante), puis captures jointes à la PR.

Si l'implémentation dévie de ce plan, `plan.md` est mis à jour dans le même commit.

## Risques

| Risque | Parade |
|---|---|
| Changements d'API entre Next 13 et 16 (`params` async, `next lint` retiré, `middleware` devenu `proxy`) | Lancer `npm run build` après chaque étape, à partir de l'étape 4 |
| framer-motion utilisé dans un composant serveur | `"use client"` sur `Section`, sans passer de fonctions en props depuis le serveur |
| Contenu « À propos » manquant | Les placeholders `[À COMPLÉTER]` restent visibles ; le **merge est bloqué** tant qu'ils ne sont pas remplacés |
| Variable `SENDGRID_API_KEY` restée sur Vercel | À supprimer à la main sur Vercel après le merge (action PO) |
| Ancienne URL `/` indexée | La redirection 307 garde l'accès ; on soumet de nouveau le sitemap dans la Search Console |

## Vérification (critères d'acceptation de spec §6)

1. `npm run lint` et `npm run build` passent.
2. `grep -ri blockchain --exclude-dir={node_modules,.next,docs,.git} .` ne renvoie rien.
3. Lancer `npm start`, puis :
   - `curl -sI -H 'Accept-Language: en-US,en;q=0.9' localhost:3000/` → `307` avec `location: /en` ;
   - sans en-tête → `/fr` ;
   - avec `de-DE` → `/fr` ;
   - avec `fr-CA` → `/fr`.
4. `curl -s localhost:3000/en` : `<html lang="en">`, `hreflang="fr"`, `hreflang="en"`, `hreflang="x-default"`,
   `canonical`, `og:image`. Même contrôle sur `/fr`.
5. `/sitemap.xml` liste `/fr` et `/en`, `/robots.txt` référence le sitemap, et `/fr/opengraph-image` renvoie 200
   (image/png).
6. Navigateur (skill `playwright-cli`) :
   - captures à 375 px et 1440 px, en FR et en EN ;
   - `document.documentElement.scrollWidth <= innerWidth` ;
   - le bascule FR ↔ EN conserve `#cto` ;
   - la modale de contact produit un `href` `mailto:` correctement encodé.
7. `grep -rn "À COMPLÉTER\|TO COMPLETE" content/` : signalé dans la PR, bloquant pour le merge.
8. Lighthouse mobile mesuré et joint (≥ 90 visé, non bloquant à cause de la vidéo hero).

## Livraison

Il faudra ton accord explicite pour :

- pousser la branche ;
- ouvrir la PR (avec le preview Vercel) ;
- faire une review IA de la PR (`/code-review`).

C'est toi qui approuves et merges. Après le merge, il faudra supprimer `SENDGRID_API_KEY` sur Vercel et soumettre de
nouveau le sitemap.

## Écarts constatés pendant l'implémentation

- `lib/i18n.ts` est découpé : les helpers de langue sont dans `lib/locales.ts`, sans import de contenu. Ainsi,
  `proxy.ts` et les composants client n'embarquent pas les textes. `lib/i18n.ts` les ré-exporte.
- `LanguageSwitcher` utilise `useRouter().push()`, comme l'exige la règle ESLint `no-location-assign-relative-destination`.
- Les sections ont `viewport={{once: true}}`. Sans ce réglage, elles redisparaissaient en sortant de l'écran.
- `tsconfig.json` passe à `target: ES2017` ; Next a ajusté `moduleResolution`, `jsx` et `include`.
- `README.md` : on retire la référence « heavily inspired by itrexgroup ». L'inspiration design est suivie dans
  l'intent design.
- Section « À propos » : les points forts passent du format `string[]` au format `{title, content}[]`, pour accueillir
  les 3 points forts fournis par le PO le 2026-12-08. La bio reprend uniquement des éléments qu'il a fournis.
