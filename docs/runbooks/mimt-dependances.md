# Correctifs du verrou et contrôles de publication

Revue du 15 décembre 2026 UTC. Base applicative `31d97be625747a37a0e8b5f159f791a1f22f57d9`, branche de reprise [#217](https://github.com/takatakca/mimtcaapp/pull/217) à `fd5341c0`. Les résultats décrivent une installation locale avec Node 22.24.0 et pnpm 10.28.0. Les avis peuvent évoluer avec le registre.

## Audit pnpm

| Périmètre | Critiques | Hautes | Modérées | Faibles | Total |
|---|---:|---:|---:|---:|---:|
| Initial, complet | 3 | 17 | 19 | 7 | 46 |
| Initial, `--prod` | 1 | 17 | 16 | 7 | 41 |
| Revue, complet | 0 | 2 | 6 | 0 | 8 |
| Revue, `--prod` | 0 | 2 | 6 | 0 | 8 |

Le résultat `--prod` regroupe les espaces de travail, y compris la chaîne de construction mobile. Ces nombres comptent les avis du registre. Ils ne renseignent pas à eux seuls sur l’exposition d’une application installée. Les deux commandes finales renvoient encore le code 1.

| Changement | Vérification |
|---|---|
| Vitest 4.1.12 dans les quatre projets concernés | La dépendance Tinypool 1.1.1 sort du verrou. Tests TypeScript, simulation et contrats PostgreSQL conservés. |
| WebSocket 8.23.2 et 7.5.15, `@fastify/websocket` 11.3.8 | Le premier essai avec l’ancien adaptateur renvoyait HTTP 400 avant l’assertion de refus. La nouvelle version injecte le numéro de protocole sous forme de chaîne. Les 30 essais de `ai.test.ts` passent sans changer leurs assertions. |
| React Router 7.18.7, `qs` 6.17.2 et `follow-redirects` 1.16.3 | Vérifier le routage du portail et les tests des passerelles API. |
| `cross-spawn` 7.1.2, `node-forge` 1.4.5, `terser` 5.51.4 et `glob` 13.0.7 | Export des deux plateformes et contrôle des sept configurations Android. |
| Vite, cartes de source désactivées | Cinq fichiers `.map` générés initialement, zéro après reconstruction. Contrôle du paramètre dans `apps/webphone/src/deploy.test.ts`. Aucune mesure de l’accès aux fichiers en production. |

## Avis mobiles à traiter avant diffusion

| Dépendance | Avis GitHub | Prochaine vérification |
|---|---|---|
| `expo-router → query-string → decode-uri-component` 0.2.2 | GHSA-qr28-fpjm-wq7f (haut), GHSA-vcc3-ghjq-m6fr | Obtenir une version parente qui prend en charge la correction ≥ 0.5.1. Le module actuel est consommé via CommonJS. Revalider les liens entrants et le retour de connexion sur les deux plateformes. |
| `@expo/cli → zod` 3.25.76 | GHSA-mrhx-c7xc-m3w5 (haut) | Passer par une CLI compatible avec la correction ≥ 4.6.6, puis vérifier la génération native. L’API possède sa propre version 4.6.7. |
| `glob` 13.0.7 et `minimatch` 10.2.6 | GHSA-qxr8-q827-836c, GHSA-c6wh-w8c3-cv3g, GHSA-g3hv-75wg-m249, GHSA-c859-jr93-m5j4 | Valider une mise à jour Expo compatible avec les corrections 14.0.6 et 11.0.8. Vérifier les fichiers inclus par Metro et les cibles compagnons. |
| `xcode → uuid` 7.0.3 | GHSA-w5hq-g745-h8pq | Tester la génération iOS avec une version de la chaîne compatible avec la correction ≥ 11.1.1. |

## Contrôles de la branche

- Reproduire avec `pnpm install --frozen-lockfile`, `pnpm --filter @mimt/shared build`, `pnpm typecheck`, `pnpm test`, `pnpm audit --json` et `pnpm audit --prod --json`. Réexaminer toute évolution, y compris l’avertissement de compatibilité des types React mobiles.
- Tests locaux réussis par ensemble, 289 partagés, 275 mobiles, 284 portail, 88 vitrine et 1 198 API en mémoire. Rejouer `scripts/db/test-postgres.sh` uniquement avec une base jetable et isolée dans `TEST_DATABASE_URL`. PostgreSQL 17.12 a exécuté les 1 339 tests sans omission, y compris les 141 qui exigent une base. Ne pas additionner les deux résultats API.
- Builds du portail, du tableau de bord et de la vitrine réussis. L’export public couvre 88 pages et 482 liens vers des fragments. Les 32 scénarios de `pnpm --filter @mimt/e2e e2e` utilisent une API locale avec téléphonie simulée.
- Les exports JavaScript Android et iOS et les sept configurations Expo passent localement. Ces contrôles ne certifient ni les exécutables natifs, ni la signature, ni les notifications, ni les boutiques.
- Vérifier les jobs de la PR à la révision exacte. Reprendre les contrôles après modification de la base. Pour annuler les changements, révoquer le commit de dépendances et de configuration dans une branche de revue puis reconstruire avec le verrou correspondant.
