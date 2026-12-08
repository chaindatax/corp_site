# AI-native SDLC — comment on travaille sur ce repo

Référence : [The AI-native SDLC Playbook](https://claude.com/fr/resources/articles/the-ai-native-sdlc-playbook).

Chaque changement significatif vit dans son propre dossier `docs/sdlc/<yyyy-mm>-<slug>/`.
Chaque étape se termine par un artefact committé ; l'étape suivante commence en le lisant.
Le repo est la source de vérité (le markdown fait foi).

| Étape       | Artefact                                                     | Qui écrit                                     | Qui valide (gate)                                                | Déclencheur de l'étape suivante |
|-------------|--------------------------------------------------------------|-----------------------------------------------|------------------------------------------------------------------|---------------------------------|
| 1. Plan     | `intent.md`                                                  | Claude, avec l'initiateur                     | Product owner (Vincent)                                          | intent.md accepté (merge)       |
| 2. Design   | `spec.md` (+ maquettes)                                      | Claude                                        | Product owner, go/no-go humain                                   | spec.md accepté                 |
| 3. Build    | `plan.md`, puis le code                                      | Claude Code en plan mode, puis implémentation | Relecture du plan avant toute édition                            | plan.md committé                |
| 4. Test     | sortie de `npm run lint` + `npm run build`, captures d'écran | Claude                                        | Vérification qui passe avant « done »                            | PR ouverte                      |
| 5. Deploy   | PR + findings de review                                      | Claude (review), humain (approbation)         | Approbation humaine ; l'agent qui a écrit le code n'approuve pas | merge sur `main`                |
| 6. Maintain | nouvel `intent.md`                                           | —                                             | —                                                                | —                               |

Règles :
- **Rien n'est implémenté sans un `plan.md` accepté.**
- Si l'implémentation dévie du plan, on met à jour `plan.md` dans le même commit.
- Quand Claude fait deux fois la même erreur, on ajoute la correction dans `CLAUDE.md`.

## Changements en cours

- [`2026-12-corp-site-refresh`](2026-12-corp-site-refresh/intent.md) — contenu, bilingue, suppression blockchain, mise à jour Next.js (étape 3 : Build — `plan.md` à rédiger)
- [`2026-12-corp-site-design`](2026-12-corp-site-design/intent.md) — refonte visuelle, inspiration itrexgroup.com (étape 1 : Plan — brouillon)
