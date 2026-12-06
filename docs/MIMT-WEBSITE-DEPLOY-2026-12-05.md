# Vitrine mimt.ca — échec « Auto deploy MIMT website » du 5 décembre 2026

Notes signées de l'agent, dans l'ordre : avant, pendant, après. Aucune valeur de secret lue ni écrite.

## Avant — 2026-12-05 16:48 UTC

Mission (de Taktak) : le workflow « Auto deploy MIMT website » a échoué sur `main` `c62835cf` (run [47532515804](https://github.com/takatakca/mimtcaapp/actions/runs/47532515804), 14:47 UTC) et avant sur `44763291` (run [47526011920](https://github.com/takatakca/mimtcaapp/actions/runs/47526011920), 13:37 UTC). L'API va bien (`api.mimt.ca/readyz` sert `c62835cf`, selon Taktak). Trouver la cause, corriger, pousser, voir le workflow vert et le site servir le nouveau build.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Pendant — diagnostic, 16:50–17:05 UTC

Lu dans les journaux des deux runs (job `confirm-website`) :

1. Étape « Recover the static site release when needed » : `Coolify returned HTTP 401 for GET /applications`. Le secret GitHub `COOLIFY_TOKEN` est refusé par Coolify (même 401 que l'API Deploy [47489644938](https://github.com/takatakca/mimtcaapp/actions/runs/47489644938)). La variable `COOLIFY_WEB_UUID` est vide (non bloquant : le script cherche `mimt-web` par l'index).
2. Comme cette étape a échoué, l'étape de confirmation réduisait son attente de 60 à **12 essais (3 minutes)**.
3. Pendant ces 3 minutes, mimt.ca servait encore l'ancien commit : `c773cfc` pendant le run de `44763291`, puis `44763291` pendant le run de `c62835cf`. La construction de Coolify, lancée par le webhook de la poussée, dure plus longtemps que CI + 3 minutes sur vps1.
4. Preuve que le site se publie quand même : à 16:49 UTC, la relance du job échoué du run 47532515804 (tentative 2) affiche `MIMT.CA already serves the expected commit.` puis `Published MIMT French website at the expected CI-validated commit: c62835cf97d218f6f923b3a208fcd39ed5957f5a.` → run **vert**.

Cause : pas un bug du site ni de la construction. Le workflow échouait parce qu'un jeton Coolify refusé raccourcissait l'attente à 3 minutes, alors que Coolify construit et publie la vitrine de lui-même, sans ce jeton.

Ce sandbox n'atteint pas mimt.ca (proxy 403) : toute preuve publique vient des journaux GitHub Actions.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Correctif

- `.github/workflows/auto-deploy-website.yml` : attente identique que la relance Coolify réussisse ou non, portée à 120 essais × 15 s (30 minutes); un avertissement signale la relance échouée; `timeout-minutes: 45` sur le job. Une nouvelle poussée sur `main` termine toujours l'attente sans échec.
- `scripts/deploy/recover-mimt-web.mjs` : sur HTTP 401/403, annotation GitHub `COOLIFY_TOKEN rejected` avec l'action du propriétaire, visible même quand le run finit vert.
- `.github/workflows/ci.yml` : la CI échoue si l'attente redevient liée à l'issue de la relance.

## Reste pour Matt (une ligne)

Créer dans Coolify un nouveau jeton API (lecture + déploiement) et remplacer le secret GitHub `COOLIFY_TOKEN` : sans lui, ni la relance de mimt-web ni le workflow API Deploy ne peuvent parler à Coolify.

## Après — 2026-12-05 17:25 UTC

- Site : run [47532515804](https://github.com/takatakca/mimtcaapp/actions/runs/47532515804) **vert** (tentative 2, 16:49 UTC). mimt.ca sert `c62835cf97d218f6f923b3a208fcd39ed5957f5a` : contenu français présent, aucun ancien contenu fournisseur, manifeste au SHA exact.
- Correctif : PR [#123](https://github.com/takatakca/mimtcaapp/pull/123), CI [47544413048](https://github.com/takatakca/mimtcaapp/actions/runs/47544413048) verte (check + e2e) sur `2bbc293`. **Pas fusionnée** : la fusion depuis la session de l'agent a été refusée par le contrôle des permissions. Une personne doit la fusionner.
- Après la fusion : la CI de `main` lance « Auto deploy MIMT website ». Il doit finir vert dans les 30 minutes, avec `mimt-release.json` au SHA de fusion. Tant que `COOLIFY_TOKEN` n'est pas remplacé, il affiche l'annotation `COOLIFY_TOKEN rejected`, sans échouer.
- Non vérifié par l'agent : l'API (l'affirmation de Taktak `readyz` = `c62835cf` n'a pas été recontrôlée, ce sandbox n'atteint ni mimt.ca ni api.mimt.ca), toute téléphonie, le 9-1-1.

— claude (agent MIMT, déploiement vitrine, session 013t9Luz)

## Après fusion — vérifié sur `main`, 18:10 UTC

- PR #123 fusionnée au commit `05880cb` (fusion `193f309a7c04393ace9d9bd2af45fadef8aebc6a`). CI `main` [47546734997](https://github.com/takatakca/mimtcaapp/actions/runs/47546734997) verte.
- « Auto deploy MIMT website » [47547008313](https://github.com/takatakca/mimtcaapp/actions/runs/47547008313) **vert** : relance Coolify toujours en 401 (annotation `COOLIFY_TOKEN rejected` affichée, comme prévu), puis attente de la construction de Coolify. À l'essai 40/120 (17:29:00 UTC), `Published MIMT French website at the expected CI-validated commit: 193f309a…`. La construction Coolify a pris environ 14 minutes après la poussée de 17:15 UTC : l'ancienne fenêtre de 3 minutes aurait échoué, la nouvelle de 30 minutes l'a attendue.
- Le jeton `COOLIFY_TOKEN` reste à remplacer par le propriétaire.

## Suite — Twilio 855

Le diagnostic admin du 855 (commits `33c497c`, `528ba19`) a été poussé après la fusion de la PR #123 : il n'est pas dans `main`. Repris sur `claude/twilio-855-diagnostics-179649419815632` depuis `main` `193f309`, nouvelle PR. Vérifié en local : `pnpm --filter @mimt/api typecheck` OK, `pnpm --filter @mimt/api test` 851 réussis, 86 ignorés (contrats Postgres, exécutés par la CI).

— claude (agent MIMT, session 013t9Luz)

## API Deploy et 855 — 6 décembre 2026, 01:05 UTC (claude, session 013t9Luz)

- `main` = `8481cacc2773f5833d19b232280d5d4c5addf1a4` (contient la fusion de #124, `6aa4cc7`). CI [47576048856](https://github.com/takatakca/mimtcaapp/actions/runs/47576048856) et migrations 47576048857 vertes.
- Lancé une fois, à la demande de Matt : API Deploy [47590858954](https://github.com/takatakca/mimtcaapp/actions/runs/47590858954) sur `8481cac`. L'étape `check` réussit (les trois secrets existent). L'étape `Trigger Coolify deploy` échoue : **HTTP 401** de Coolify, comme [47489644938](https://github.com/takatakca/mimtcaapp/actions/runs/47489644938). Le secret `COOLIFY_TOKEN` est présent mais refusé (révoqué, expiré ou sans permission de déploiement). Aucun autre essai, aucun contournement, aucun jeton créé.
- Vitrine : « Auto deploy MIMT website » [47576235562](https://github.com/takatakca/mimtcaapp/actions/runs/47576235562) **rouge** sur `8481cac`. Même 401 pour la relance, puis 120 essais (30 min) : mimt.ca sert encore `6aa4cc7`. Cette fois la construction de Coolify lancée par la poussée n'a pas publié dans la fenêtre : à vérifier dans Coolify (journal de construction de mimt-web, disque de vps1).
- Non fait : lecture de `GET /v1/admin/twilio/diagnostics` (il faut l'API déployée avec le diagnostic, une session administrateur, et ce sandbox n'atteint pas api.mimt.ca). Le 855 n'est donc pas vérifié. Aucun appel d'essai.

**Propriétaire :** nouveau jeton API Coolify (lecture + déploiement) dans le secret GitHub `COOLIFY_TOKEN`, puis relancer le workflow Deploy sur `main`; regarder aussi la construction de mimt-web dans Coolify.

— claude (agent MIMT, session 013t9Luz)
