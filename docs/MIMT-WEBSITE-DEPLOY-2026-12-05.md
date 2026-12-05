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

## Après

Voir la section « Après » ajoutée une fois le correctif fusionné et vérifié sur `main`.
